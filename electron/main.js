import { join, normalize, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { app, BrowserWindow, Menu, net, protocol, shell } from "electron";

const GAME_FOLDER = join(app.getAppPath(), "dist");
const GAME_HOST = "ekonomia";
const GAME_URL = `app://${GAME_HOST}/`;

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data:",
  "connect-src 'self' https:", // The shared Hall of Fame
  "object-src 'none'",
  "base-uri 'none'"
].join("; ");

let mainWindow = null;

// A protocol of its own gives the game a secure origin, which modules and saved games need.
protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } }
]);

async function serveGameFile(request) {
  const { host, pathname } = new URL(request.url);
  const path = normalize(join(GAME_FOLDER, decodeURIComponent(pathname === "/" ? "/index.html" : pathname)));
  if (host !== GAME_HOST || !path.startsWith(GAME_FOLDER + sep)) {
    return new Response("Not found", { status: 404 });
  }
  const file = await net.fetch(pathToFileURL(path).toString());
  const headers = new Headers(file.headers);
  headers.set("Content-Security-Policy", CONTENT_SECURITY_POLICY);
  return new Response(file.body, { status: file.status, headers });
}

function openInBrowser(url) {
  if (url.startsWith("https://")) shell.openExternal(url);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 360,
    minHeight: 480,
    backgroundColor: "#dce6e0",
    autoHideMenuBar: true,
    show: false,
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false }
  });

  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  // Links open in the default browser. The window itself only ever shows the game.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openInBrowser(url);
    return { action: "deny" };
  });
  mainWindow.webContents.on("will-navigate", (event) => {
    if (!event.url.startsWith(GAME_URL)) event.preventDefault();
  });

  // Copying the scorecard is the only feature that needs a permission.
  mainWindow.webContents.session.setPermissionRequestHandler((_contents, permission, respond) => {
    respond(permission === "clipboard-sanitized-write");
  });

  mainWindow.loadURL(GAME_URL);
}

function createMenu() {
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      ...(process.platform === "darwin" ? [{ role: "appMenu" }] : [{ label: "Game", submenu: [{ role: "quit" }] }]),
      { role: "editMenu" },
      {
        label: "View",
        submenu: [
          { role: "resetZoom" },
          { role: "zoomIn" },
          { role: "zoomOut" },
          { type: "separator" },
          { role: "togglefullscreen" }
        ]
      },
      { role: "windowMenu" }
    ])
  );
}

// Two copies of the game would overwrite each other's saved data.
if (app.requestSingleInstanceLock()) {
  app.on("second-instance", () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });

  app.whenReady().then(() => {
    protocol.handle("app", serveGameFile);
    createMenu();
    createWindow();

    app.on("activate", () => {
      if (!mainWindow) createWindow();
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
} else {
  app.quit();
}

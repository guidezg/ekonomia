import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { closeDialog, isDialogOpen } from "./ui/dialog.js";

/** Connects the game to the features of the browser, phone or computer it runs on. */
export function initPlatform() {
  if (Capacitor.isNativePlatform()) {
    // Android's back button closes the open dialog first and then leaves the app.
    App.addListener("backButton", () => {
      if (isDialogOpen()) closeDialog();
      else App.minimizeApp();
    });
  } else if (import.meta.env.PROD && location.protocol.startsWith("http")) {
    // Browsers need a service worker to run the game offline. The apps contain all files.
    navigator.serviceWorker?.register("./sw.js").catch(() => {
      // Offline play is optional; the game works without it.
    });
  }
}

// Draws src/art/euro-map.svg from the public-domain borders of Natural Earth.
import { readFile, writeFile } from "node:fs/promises";
import { geoArea, geoAzimuthalEqualArea, geoCentroid, geoGraticule, geoPath } from "d3-geo";
import { merge } from "topojson-client";
import { presimplify, quantile, simplify } from "topojson-simplify";

const WIDTH = 900;
const HEIGHT = 600;
const WALL_HEIGHT = 9;

// Members of the euro area during the game, with the ISO 3166 codes used in the data.
// Tone varies the shade of green, so that neighbors can be told apart.
const MEMBERS = {
  Austria: { codes: ["040"], tone: 1 },
  Belgium: { codes: ["056"], tone: 2 },
  Cyprus: { codes: ["196"], names: ["N. Cyprus"], tone: 0 },
  Estonia: { codes: ["233"], tone: 1 },
  Finland: { codes: ["246"], tone: 0 },
  France: { codes: ["250", "492"], tone: 0 },
  Germany: { codes: ["276"], tone: 3 },
  Greece: { codes: ["300"], tone: 1 },
  Ireland: { codes: ["372"], tone: 1 },
  Italy: { codes: ["380", "674", "336"], tone: 2 },
  Latvia: { codes: ["428"], tone: 2, joins: 2014 },
  Lithuania: { codes: ["440"], tone: 0, joins: 2015 },
  Luxembourg: { codes: ["442"], tone: 1 },
  Malta: { codes: ["470"], tone: 1 },
  Netherlands: { codes: ["528"], tone: 1 },
  Portugal: { codes: ["620"], tone: 2 },
  Slovakia: { codes: ["703"], tone: 2 },
  Slovenia: { codes: ["705"], tone: 0 },
  Spain: { codes: ["724"], tone: 3 }
};

const RIVERS = {
  Rhine: [[8.6, 47.6], [7.6, 47.6], [7.8, 48.6], [8.4, 49.5], [8.2, 50.0], [7.6, 50.4], [6.9, 51.0], [6.3, 51.8], [4.6, 51.9]],
  Danube: [[8.5, 48.0], [10.0, 48.4], [12.1, 49.0], [13.5, 48.6], [14.3, 48.3], [16.4, 48.2], [17.1, 48.1], [18.7, 47.8]],
  Elbe: [[13.7, 51.0], [12.7, 51.9], [11.7, 52.2], [11.5, 53.0], [10.0, 53.5], [9.0, 53.9]],
  Loire: [[4.1, 45.6], [4.0, 46.5], [3.0, 47.3], [1.9, 47.9], [0.7, 47.4], [-1.5, 47.2]],
  Seine: [[4.7, 47.6], [4.0, 48.3], [2.4, 48.8], [1.1, 49.3], [0.3, 49.4]],
  Rhone: [[6.2, 46.2], [4.8, 45.7], [4.8, 44.5], [4.7, 43.5]],
  Garonne: [[1.0, 42.9], [1.4, 43.6], [-0.5, 44.8], [-1.0, 45.5]],
  Po: [[7.2, 44.8], [8.6, 45.1], [10.0, 45.0], [12.3, 45.0]],
  Ebro: [[-3.6, 42.8], [-1.0, 41.7], [0.5, 41.1], [0.7, 40.7]],
  Tagus: [[-2.5, 40.4], [-4.0, 39.9], [-7.0, 39.6], [-9.0, 38.9]]
};

// [longitude, latitude, size]
const MOUNTAINS = [
  [6.9, 45.3, 1.2], [8.3, 46.1, 1], [10.6, 46.6, 1.25], [12.6, 47.0, 1.05], [14.4, 47.3, 0.85],
  [-0.6, 42.6, 1], [1.3, 42.4, 0.85], [2.9, 45.1, 0.7],
  [-3.4, 37.1, 0.85], [-5.6, 42.8, 0.75], [13.4, 42.3, 0.8], [21.4, 39.7, 0.85], [19.9, 48.9, 0.8]
];
const TREES = [
  [24.5, 62.4, 1.2], [26.6, 63.6, 1.3], [28.2, 62.2, 1.1], [25.4, 65.3, 1.2], [27.6, 66.6, 1.1], [23.8, 61.2, 1], [26.6, 68.2, 0.9],
  [25.7, 58.7, 0.9], [26.6, 57.1, 0.9], [23.4, 55.6, 0.9], [8.2, 48.2, 0.8], [13.0, 48.95, 0.8],
  [-0.9, 44.2, 0.9], [5.6, 48.4, 0.8], [15.6, 47.9, 0.7], [-7.9, 42.9, 0.9], [-8.2, 40.3, 0.8], [-8.1, 53.2, 0.8]
];
const TURBINES = [[12.9, 53.2, 0.9], [-2.6, 39.4, 1.1], [-4.7, 41.6, 0.9], [-9.0, 52.6, 0.7]];

const projection = geoAzimuthalEqualArea()
  .rotate([-11, -52])
  .clipExtent([[-700, -400], [WIDTH + 700, HEIGHT + 400]]);
// The four corners of the euro area decide the scale.
projection.fitExtent([[60, 34], [WIDTH - 90, HEIGHT - 34]], {
  type: "MultiPoint",
  coordinates: [[-10.5, 52], [-9.5, 37], [28, 70.1], [34.6, 35], [23.5, 34.9]]
});
const path = geoPath(projection).digits(1);

const source = JSON.parse(await readFile("node_modules/world-atlas/countries-50m.json", "utf8"));
const weighted = presimplify(source);
const world = simplify(weighted, quantile(weighted, 0.3));
const countries = world.objects.countries.geometries;

// Drops overseas territories and islands too small to see.
function keepMainland(shape, minArea) {
  const coordinates = shape.coordinates.filter((polygon) => {
    const part = { type: "Polygon", coordinates: polygon };
    const [longitude, latitude] = geoCentroid(part);
    const isEurope = longitude > -13 && longitude < 40 && latitude > 33 && latitude < 72;
    return isEurope && geoArea(part) > minArea;
  });
  return { type: "MultiPolygon", coordinates };
}

const isPart = ({ codes, names = [] }, country) => codes.includes(country.id) || names.includes(country.properties.name);
const memberPaths = Object.entries(MEMBERS).map(([name, member]) => {
  const parts = countries.filter((country) => isPart(member, country));
  // Malta is so small that it only survives without simplification.
  const shape = name === "Malta" ? merge(weighted, parts) : keepMainland(merge(world, parts), 1.2e-5);
  const d = path(shape);
  if (!d) throw new Error(`${name} is missing from the map`);
  return { name, ...member, d };
});

const others = countries.filter((country) => !Object.values(MEMBERS).some((member) => isPart(member, country)));
const nearby = others.filter((country) => {
  const [longitude, latitude] = geoCentroid(merge(world, [country]));
  return (longitude > -25 && longitude < 65 && latitude > 20 && latitude < 75) || country.id === "643";
});
const othersPath = path(merge(world, nearby));

const at = (longitude, latitude) => projection([longitude, latitude]).map((n) => n.toFixed(1)).join(" ");
const place = (list, symbol) => list
  .map(([longitude, latitude, size]) => ({ size, longitude, latitude }))
  .sort((a, b) => b.latitude - a.latitude) // Draws what lies further south in front
  .map(({ longitude, latitude, size }) => `<use href="#${symbol}" transform="translate(${at(longitude, latitude)}) scale(${size})" />`)
  .join("\n    ");

// A smooth curve through the points of a river
function curve(points) {
  const p = points.map((point) => projection(point));
  let d = `M${p[0].map((n) => n.toFixed(1))}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [before, start, end, after] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    const c1 = [start[0] + (end[0] - before[0]) / 6, start[1] + (end[1] - before[1]) / 6];
    const c2 = [end[0] - (after[0] - start[0]) / 6, end[1] - (after[1] - start[1]) / 6];
    d += `C${[c1, c2, end].map((point) => point.map((n) => n.toFixed(1)).join(" ")).join(" ")}`;
  }
  return d;
}

const joins = (member) => (member.joins ? ` data-joins="${member.joins}"` : "");
const template = await readFile("scripts/map-template.svg", "utf8");
const parts = {
  GRATICULE: path(geoGraticule().step([10, 10]).extent([[-60, 10], [90, 80]])()),
  OTHERS: othersPath,
  WALL_HEIGHT: String(WALL_HEIGHT),
  WALLS: memberPaths.map((member) => `<path${joins(member)} d="${member.d}" />`).join("\n      "),
  LANDS: memberPaths.map((member) => `<path class="tone-${member.tone}"${joins(member)} d="${member.d}" />`).join("\n      "),
  RIVERS: Object.values(RIVERS).map((points) => `<path d="${curve(points)}" />`).join("\n    "),
  MOUNTAINS: place(MOUNTAINS, "map-mountain"),
  TREES: place(TREES, "map-tree"),
  TURBINES: place(TURBINES, "map-turbine")
};
const svg = template
  .replace(/\{\{(\w+)\}\}/g, (_match, key) => parts[key])
  .replace(/\{(-?[\d.]+), (-?[\d.]+)\}/g, (_match, longitude, latitude) => at(Number(longitude), Number(latitude)));
await writeFile("src/art/euro-map.svg", svg);
console.log(`src/art/euro-map.svg: ${Math.round(svg.length / 1024)} KB`);

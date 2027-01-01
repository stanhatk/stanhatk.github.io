import { geoContains } from "d3-geo";
import { feature } from "topojson-client";
import land from "world-atlas/land-110m.json";

const WIDTH = 1000;
const NORTH = 75;
const SOUTH = -56;
const STEP = 2.25;

export const mapSize = { width: WIDTH, height: ((NORTH - SOUTH) / 360) * WIDTH };

export const project = (lon: number, lat: number) => ({
  x: +(((lon + 180) / 360) * WIDTH).toFixed(1),
  y: +(((NORTH - lat) / 360) * WIDTH).toFixed(1),
});

let cached: string | undefined;

/** One SVG path with a zero-length segment per land dot; round line caps draw the dots. */
export function landDots() {
  if (cached) return cached;
  const topology = land as any;
  const shape = feature(topology, topology.objects.land) as any;
  let path = "";
  for (let lat = NORTH - STEP; lat > SOUTH; lat -= STEP) {
    for (let lon = -180; lon < 180; lon += STEP) {
      if (!geoContains(shape, [lon, lat])) continue;
      const { x, y } = project(lon, lat);
      path += `M${x} ${y}h0`;
    }
  }
  return (cached = path);
}

export const palettes = ["graphite", "forest", "mono"] as const;

export type Palette = (typeof palettes)[number];

/** The palette the site uses. The colours are in `src/app/palettes.css`. */
export const palette: Palette = "graphite";

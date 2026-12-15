import { z } from "zod";

/**
 * Token reference format: `token:<group>/<name>` (e.g. `token:primary/600`, `token:radius/md`)
 */
export const TokenRefSchema = z.string().regex(/^token:[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/);
export type TokenRef = z.infer<typeof TokenRefSchema>;

export const ColorValueSchema = z.union([TokenRefSchema, z.string()]);
export const RadiusValueSchema = z.union([TokenRefSchema, z.number().nonnegative()]);
export const SpaceValueSchema = z.union([TokenRefSchema, z.number().nonnegative()]);

export const TokenSetSchema = z.object({
  colors: z.record(z.string(), z.string()),
  radius: z.record(z.string(), z.number()),
  space: z.record(z.string(), z.number()),
  typography: z
    .record(
      z.string(),
      z.object({
        font: z.string(),
        weight: z.number(),
        size: z.number(),
        lineHeight: z.number().optional(),
      })
    )
    .optional(),
});

export type TokenSet = z.infer<typeof TokenSetSchema>;

export const DEFAULT_LIGHT_TOKENS: TokenSet = {
  colors: {
    "primary/600": "#2563EB",
    "primary/700": "#1D4ED8",
    "on-primary": "#FFFFFF",
    "ink/900": "#111827",
    "ink/600": "#4B5563",
    "surface/0": "#FFFFFF",
    "surface/50": "#F6F6F7",
    "border/300": "#D1D5DB",
  },
  radius: {
    "radius/sm": 6,
    "radius/md": 9,
    "radius/lg": 14,
  },
  space: {
    "space/1": 4,
    "space/2": 8,
    "space/3": 12,
    "space/4": 16,
    "space/5": 20,
  },
};

import { z } from "zod";
import { ColorValueSchema, RadiusValueSchema } from "./tokens.js";

export const AutoLayoutSchema = z.object({
  dir: z.enum(["row", "column"]),
  gap: z.number().nonnegative().default(0),
  pad: z
    .union([
      z.tuple([z.number(), z.number()]),
      z.tuple([z.number(), z.number(), z.number(), z.number()]),
    ])
    .default([0, 0]),
  align: z.enum(["start", "center", "end", "stretch"]).default("start"),
  justify: z.enum(["start", "center", "end", "space-between"]).default("start"),
});

export const LayoutSchema = z.object({
  x: z.number().optional(),
  y: z.number().optional(),
  w: z.number().nonnegative(),
  h: z.number().nonnegative(),
  auto: AutoLayoutSchema.optional(),
});

export const StyleSchema = z.object({
  fill: ColorValueSchema.optional(),
  stroke: ColorValueSchema.optional(),
  strokeWidth: z.number().nonnegative().optional(),
  radius: RadiusValueSchema.optional(),
  opacity: z.number().min(0).max(1).optional(),
});

export const TextPropsSchema = z.object({
  value: z.string(),
  font: z.string().default("Inter"),
  weight: z.number().default(400),
  size: z.number().positive().default(14),
  color: ColorValueSchema.optional(),
  align: z.enum(["left", "center", "right"]).optional(),
});

export const NodeMetaSchema = z.object({
  fromSketch: z.string().optional(),
  createdBy: z.string().optional(),
  locked: z.boolean().optional(),
  visible: z.boolean().optional(),
});

export const SketchStrokeSchema = z.object({
  id: z.string(),
  points: z.array(z.tuple([z.number(), z.number()])),
  color: z.string(),
  width: z.number().positive().default(2),
  label: z.string().optional(),
});

export const UmlAttributeSchema = z.object({
  visibility: z.enum(["+", "-", "#", "~"]).default("-"),
  name: z.string(),
  type: z.string(),
});

export const UmlMethodSchema = z.object({
  visibility: z.enum(["+", "-", "#", "~"]).default("+"),
  name: z.string(),
  params: z.string().default(""),
  returnType: z.string().default("void"),
});

export const BaseNodeSchema = z.object({
  id: z.string().min(1),
  name: z.string().optional(),
  parent: z.string().nullable(),
  children: z.array(z.string()).default([]),
  layout: LayoutSchema.optional(),
  style: StyleSchema.optional(),
  text: TextPropsSchema.optional(),
  meta: NodeMetaSchema.optional(),
});

export const DesignNodeSchema = z.discriminatedUnion("type", [
  BaseNodeSchema.extend({ type: z.literal("page") }),
  BaseNodeSchema.extend({ type: z.literal("frame") }),
  BaseNodeSchema.extend({ type: z.literal("rect") }),
  BaseNodeSchema.extend({ type: z.literal("ellipse") }),
  BaseNodeSchema.extend({ type: z.literal("text") }),
  BaseNodeSchema.extend({
    type: z.literal("image"),
    src: z.string(),
  }),
  BaseNodeSchema.extend({
    type: z.literal("component"),
    componentKey: z.string(),
  }),
  BaseNodeSchema.extend({
    type: z.literal("instance"),
    component: z.string(),
  }),
  BaseNodeSchema.extend({
    type: z.literal("sketch"),
    strokes: z.array(SketchStrokeSchema).default([]),
  }),
  BaseNodeSchema.extend({
    type: z.literal("uml.class"),
    className: z.string(),
    stereotype: z.string().optional(),
    attributes: z.array(UmlAttributeSchema).default([]),
    methods: z.array(UmlMethodSchema).default([]),
  }),
  BaseNodeSchema.extend({
    type: z.literal("uml.edge"),
    sourceId: z.string(),
    targetId: z.string(),
    relation: z.enum(["association", "inheritance", "composition", "aggregation", "dependency"]),
    sourceMultiplicity: z.string().optional(),
    targetMultiplicity: z.string().optional(),
    label: z.string().optional(),
  }),
]);

export type DesignNode = z.infer<typeof DesignNodeSchema>;
export type DesignNodeType = DesignNode["type"];

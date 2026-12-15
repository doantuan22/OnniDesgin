import { z } from "zod";
import { DesignNodeSchema } from "./nodes.js";
import { DEFAULT_LIGHT_TOKENS, TokenSetSchema } from "./tokens.js";

export const SCHEMA_VERSION = 1 as const;

export const DesignDocumentSchema = z.object({
  schemaVersion: z.literal(SCHEMA_VERSION),
  projectId: z.string().min(1),
  name: z.string().min(1),
  activeMode: z.enum(["ui", "uml"]).default("ui"),
  activePageId: z.string().min(1),
  pages: z.array(z.string()).min(1),
  nodes: z.record(z.string(), DesignNodeSchema),
  tokens: z.record(z.string(), TokenSetSchema),
  activeTokenSet: z.string().default("light"),
  updatedAt: z.string(),
});

export type DesignDocument = z.infer<typeof DesignDocumentSchema>;

export function createSampleDocument(): DesignDocument {
  return {
    schemaVersion: SCHEMA_VERSION,
    projectId: "sample-booking-app",
    name: "Ứng dụng đặt phòng · Màn hình đăng nhập",
    activeMode: "ui",
    activePageId: "page_main",
    pages: ["page_main"],
    activeTokenSet: "light",
    tokens: {
      light: DEFAULT_LIGHT_TOKENS,
    },
    nodes: {
      page_main: {
        id: "page_main",
        type: "page",
        name: "Trang chính",
        parent: null,
        children: ["frame_sketch_01", "frame_login"],
      },
      frame_sketch_01: {
        id: "frame_sketch_01",
        type: "frame",
        name: "Phác thảo 01",
        parent: "page_main",
        children: ["sketch_01"],
        layout: { x: 80, y: 64, w: 280, h: 460 },
        style: { fill: "token:surface/0", radius: "token:radius/lg" },
      },
      sketch_01: {
        id: "sketch_01",
        type: "sketch",
        name: "Nét bút · 6",
        parent: "frame_sketch_01",
        children: [],
        strokes: [],
      },
      frame_login: {
        id: "frame_login",
        type: "frame",
        name: "Đăng nhập · hoàn chỉnh",
        parent: "page_main",
        children: ["txt_title", "input_email", "input_password", "btn_login"],
        layout: {
          x: 440,
          y: 64,
          w: 280,
          h: 460,
          auto: { dir: "column", gap: 12, pad: [24, 24], align: "stretch", justify: "start" },
        },
        style: { fill: "token:surface/0", radius: "token:radius/lg" },
      },
      txt_title: {
        id: "txt_title",
        type: "text",
        name: "Tiêu đề",
        parent: "frame_login",
        children: [],
        layout: { w: 232, h: 28 },
        text: { value: "Chào mừng trở lại", font: "Inter", weight: 700, size: 18, color: "token:ink/900", align: "center" },
      },
      input_email: {
        id: "input_email",
        type: "instance",
        name: "Ô nhập email",
        component: "Input/Text",
        parent: "frame_login",
        children: [],
        layout: { w: 232, h: 36 },
        style: { fill: "token:surface/0", stroke: "token:border/300", strokeWidth: 1, radius: "token:radius/md" },
        text: { value: "ban@email.com", font: "Inter", weight: 400, size: 12, color: "token:ink/600" },
      },
      input_password: {
        id: "input_password",
        type: "instance",
        name: "Ô nhập mật khẩu",
        component: "Input/Password",
        parent: "frame_login",
        children: [],
        layout: { w: 232, h: 36 },
        style: { fill: "token:surface/0", stroke: "token:border/300", strokeWidth: 1, radius: "token:radius/md" },
        text: { value: "••••••••", font: "Inter", weight: 400, size: 12, color: "token:ink/600" },
      },
      btn_login: {
        id: "btn_login",
        type: "instance",
        name: "Nút đăng nhập",
        component: "Button/Primary",
        parent: "frame_login",
        children: [],
        layout: {
          w: 232,
          h: 36,
          auto: { dir: "row", gap: 8, pad: [12, 20], align: "center", justify: "center" },
        },
        style: { fill: "token:primary/600", radius: "token:radius/md" },
        text: { value: "Đăng nhập", font: "Inter", weight: 600, size: 12, color: "token:on-primary", align: "center" },
        meta: { fromSketch: "sk_05", createdBy: "agent:claude-code" },
      },
    },
    updatedAt: new Date().toISOString(),
  };
}

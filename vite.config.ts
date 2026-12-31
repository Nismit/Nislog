import devServer from "@hono/vite-dev-server";
import ssg from "@hono/vite-ssg";
import { defineConfig } from "vite";

const entry = "./app/server.ts";

export default defineConfig({
  ssr: {
    external: ["remark", "remark-gfm", "gray-matter"],
  },
  resolve: {
    alias: [{ find: /#/, replacement: "/app/" }],
    builtins: [/^node:/],
  },
  plugins: [devServer({ entry }), ssg({ entry })],
});

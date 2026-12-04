import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, path.resolve(import.meta.dirname, ".."), "");

  return {
    plugins: [tailwindcss(), solid()],
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: "serve",
    },
    server: {
      port: Number(env.PORT_FRONTEND),
      proxy: {
        "/api": {
          target: env.URL_BACKEND,
          ws: true,
        },
      },
    },
  };
});

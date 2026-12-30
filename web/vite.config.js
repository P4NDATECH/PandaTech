import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { routeMeta, pageTitle } from "./src/data/routeMeta.js";

const escape = s => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  let origin = "https://www.pandatechstudio.com";
  if (env.VITE_SITE_URL) {
    const url = new URL(env.VITE_SITE_URL);
    if (!["https:", "http:"].includes(url.protocol)) throw new Error("VITE_SITE_URL debe ser una URL HTTP(S).");
    origin = url.origin;
  }
  let output;
  return {
    plugins: [react(), {
      name: "pandatech-route-metadata",
      apply: "build",
      configResolved(config) { output = resolve(config.root, config.build.outDir); },
      async writeBundle() {
        const template = await readFile(resolve(output, "index.html"), "utf8");
        for (const [path, [, description]] of Object.entries(routeMeta)) {
          const title = escape(pageTitle(path));
          let html = template.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
            .replace(/(<meta name="description" content=")[^"]*"/, `$1${escape(description)}"`)
            .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
            .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${escape(description)}"`);
          if (origin) html = html.replace("</head>", `<link rel="canonical" href="${origin}${path}" /><meta property="og:url" content="${origin}${path}" /></head>`);
          const dir = path === "/" ? output : resolve(output, path.slice(1));
          await mkdir(dir, { recursive: true });
          await writeFile(resolve(dir, "index.html"), html);
        }
        // Vercel sirve 404.html en las rutas que no existen; React muestra ahí su propia página.
        await writeFile(resolve(output, "404.html"), template.replace(/<title>.*?<\/title>/, `<title>${pageTitle("404")}</title>`)
          .replace('content="index, follow"', 'content="noindex"'));
        await writeFile(resolve(output, "robots.txt"), `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ""}`);
        if (origin) await writeFile(resolve(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(routeMeta).map(p => `<url><loc>${escape(origin + p)}</loc></url>`).join("")}</urlset>`);
      },
    }],
  };
});

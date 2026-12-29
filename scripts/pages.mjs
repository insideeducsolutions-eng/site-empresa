import { copyFile, mkdir, writeFile } from "node:fs/promises";

// GitHub Pages serves static files, so direct visits need an entry for each route.
const routes = ["sobre", "proposito", "solucoes", "projetos", "contatos", "falar-conosco", "trabalhe-conosco"];
for (const route of routes) {
  await mkdir(`docs/${route}`, { recursive: true });
  await copyFile("docs/index.html", `docs/${route}/index.html`);
}
await copyFile("docs/index.html", "docs/404.html");
await writeFile("docs/.nojekyll", "");

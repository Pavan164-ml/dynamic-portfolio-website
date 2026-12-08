// Injects the server-rendered app into dist/index.html so crawlers and
// no-JS clients get the full portfolio content in the raw HTML.
import { readFile, writeFile, rm, readdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

process.env.NODE_ENV = "production";
const root = process.cwd();
const distHtml = path.join(root, "dist", "index.html");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render } = await import(pathToFileURL(ssrEntry).href);
const appHtml = await render();

const template = await readFile(distHtml, "utf8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error("Prerender: <div id=\"root\"></div> not found in dist/index.html");
}

// Without JavaScript, skip the loading overlay and show everything.
const noscript = `<noscript><style>
      .loading-screen, .loading-header { display: none !important; }
      body { overflow-y: auto !important; background-color: #0b080c !important; }
      .arch-trigger { display: none !important; }
      .what-content-in { opacity: 1 !important; animation: none !important; }
    </style></noscript>`;

// Lazy chunks (MainContainer, Navbar, ...) carry their own CSS, which Vite only
// injects once their JS loads. Link it up front so the prerendered markup is
// styled for no-JS clients; Vite skips stylesheets that are already present.
const base = template.match(/<script type="module"[^>]*src="([^"]*\/)index-[^"]+\.js"/)?.[1] ?? "/";
const cssFiles = (await readdir(path.join(root, "dist"))).filter(
  (file) => file.endsWith(".css") && !template.includes(file)
);
const cssLinks = cssFiles
  .map((file) => `<link rel="stylesheet" crossorigin href="${base}${file}">`)
  .join("\n    ");

const output = template
  .replace(marker, `<div id="root">${appHtml}</div>`)
  .replace("</head>", `  ${cssLinks}\n    ${noscript}\n  </head>`);

await writeFile(distHtml, output);
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });

const text = appHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
console.log(`Prerendered ${appHtml.length.toLocaleString()} chars of HTML (${text.split(" ").length} words) into dist/index.html`);

const fs = require("fs");
const path = require("path");
let base;
try {
  base = new URL(process.argv[2]);
  if (base.protocol !== "https:" || base.search || base.hash) throw new Error();
} catch {
  console.error("Informe a URL HTTPS pública sem parâmetros ou fragmentos.");
  process.exit(1);
}
const url = base.href.replace(/\/+$/, "") + "/";
const escape = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const file = path.join(__dirname, "index.html");
let html = fs.readFileSync(file, "utf8");
html = html.replace(/\s*<!-- SEO_PUBLICO -->[\s\S]*?<!-- FIM_SEO_PUBLICO -->/g, "");
html = html.replace("</head>", '  <!-- SEO_PUBLICO -->\n  <link rel="canonical" href="' + escape(url) + '">\n  <meta property="og:url" content="' + escape(url) + '">\n  <meta property="og:image" content="' + escape(url + "davi.webp") + '">\n  <!-- FIM_SEO_PUBLICO -->\n</head>');
fs.writeFileSync(file, html);
fs.writeFileSync(path.join(__dirname, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + escape(url) + '</loc></url><url><loc>' + escape(url + "privacidade.html") + '</loc></url></urlset>\n');
fs.writeFileSync(path.join(__dirname, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + url + "sitemap.xml\n");
console.log("SEO configurado para " + url);

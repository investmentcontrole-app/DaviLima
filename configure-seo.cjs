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
html = html.replace(/^\s*<meta (?:property="og:|name="twitter:)[^>]*>\s*$/gm, "");
const image = escape(url + "capa-compartilhamento-v6.jpg");
const block = `  <!-- SEO_PUBLICO -->
  <link rel="canonical" href="${escape(url)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="Davi Lima | Consultor Comercial iGreen">
  <meta property="og:description" content="Menos gastos. Mais possibilidades. Conheça as soluções iGreen com Davi Lima.">
  <meta property="og:url" content="${escape(url)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:secure_url" content="${image}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Davi Lima, consultor comercial iGreen, diante de uma paisagem com painéis solares.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Davi Lima | Consultor Comercial iGreen">
  <meta name="twitter:description" content="Menos gastos. Mais possibilidades. Conheça as soluções iGreen com Davi Lima.">
  <meta name="twitter:image" content="${image}">
  <!-- FIM_SEO_PUBLICO -->`;
html = html.replace("</head>", block + "\n</head>");
fs.writeFileSync(file, html);
fs.writeFileSync(path.join(__dirname, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + escape(url) + '</loc></url><url><loc>' + escape(url + "privacidade.html") + '</loc></url></urlset>\n');
fs.writeFileSync(path.join(__dirname, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + url + "sitemap.xml\n");
console.log("Compartilhamento configurado para " + url);

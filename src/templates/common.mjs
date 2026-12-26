import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const font = readFileSync(new URL('../fonts/ubuntu-sans-dersler.woff2', import.meta.url)).toString('base64');
// Font her sayfaya gömülür: sayfalar tek dosya olarak internetsiz de aynı görünür.
export const fontFace = `/* Ubuntu Sans Dersler: Ubuntu Sans alt kümesi, Copyright 2010-2022 Canonical Ltd, Ubuntu Font Licence 1.0 */
@font-face{font-family:'Ubuntu Sans Dersler';src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:400 800;font-stretch:75% 100%;font-display:block}`;
export const css = (...files) => fontFace + '\n' + files.map((f) => read(`engine/${f}`)).join('\n');
export const js = (...files) => files.map((f) => read(`engine/${f}`)).join('\n').replace(/<\/script/g, '<\\/script');
const favicon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M8 6h4v20H8a6 6 0 0 1-6-6v-8a6 6 0 0 1 6-6Z" fill="#2f5bea"/><path d="M12 6h8v20h-8z" fill="#d61f5c"/><path d="M20 6h4a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-4z" fill="#ffc527"/></svg>')}`;
export const page = ({ title, desc = '', style, body, bodyAttr = '', script = '', head = '' }) => `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${desc ? `<meta name="description" content="${desc}">` : ''}
<link rel="icon" href="${favicon}">
${head}<style>
${style}
</style>
</head>
<body${bodyAttr ? ' ' + bodyAttr : ''}>
${body}
${script ? `<script>\n${script}\n</script>` : ''}
</body>
</html>
`;
/** Görünen ad: “Ders 4” ya da ara dersin kendi adı. */
export const lessonName = (cur) => cur.name || `Ders ${cur.n}`;
export const pad2 = (n) => String(n).padStart(2, '0');
export const LETTERS = ['A', 'B', 'C', 'D'];

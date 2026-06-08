// Generates a minimal, valid single-page placeholder PDF so the "Download CV"
// link resolves before the real CV is supplied. Replace public/cv/*.pdf later.
const fs = require('fs');
const path = require('path');

const objs = [];
objs.push('<< /Type /Catalog /Pages 2 0 R >>');
objs.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>');
const stream =
  'BT /F1 22 Tf 60 760 Td (Mohammed Al Hammadi) Tj ' +
  '0 -30 Td /F1 12 Tf (Government Performance & Strategy Leader) Tj ' +
  '0 -40 Td (This is a placeholder CV. Replace public/cv/mohammed-al-hammadi-cv.pdf) Tj ' +
  '0 -16 Td (with the real document.) Tj ET';
objs.push(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

let pdf = '%PDF-1.4\n';
const offsets = [];
objs.forEach((o, i) => {
  offsets.push(pdf.length);
  pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
});
const xrefPos = pdf.length;
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
offsets.forEach((off) => {
  pdf += String(off).padStart(10, '0') + ' 00000 n \n';
});
pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

const out = path.join(__dirname, '..', 'public', 'cv', 'mohammed-al-hammadi-cv.pdf');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, pdf, 'latin1');
console.log('Wrote', out, '(' + pdf.length + ' bytes)');

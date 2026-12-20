// Generates certificate.pdf — the completion certificate for the skillmap's
// final reward node. Hand-built minimal PDF (landscape letter, no deps).
// Run: node tools/gen-certificate.js
"use strict";
const fs = require("fs");
const path = require("path");

// centered text helper: rough Helvetica width = size * 0.5 per char (bold ~0.55)
const center = (text, size, y, bold) => {
  const w = text.length * size * (bold ? 0.55 : 0.5);
  const x = (792 - w) / 2;
  return `BT /${bold ? "F1" : "F2"} ${size} Tf ${x.toFixed(1)} ${y} Td (${text}) Tj ET`;
};

const content = [
  // purple double border
  "4 w 0.36 0.25 0.42 RG 30 30 732 552 re S",
  "1 w 0.47 0.86 0.32 RG 42 42 708 528 re S",
  center("CERTIFICATE OF COMPLETION", 30, 470, true),
  center("awarded to a true", 16, 400, false),
  center("TypeScript Adventurer", 34, 350, true),
  center("for completing all five levels of the", 16, 290, false),
  center("D&D Dice Roller", 28, 240, true),
  center("arrays - functions - sprites - loops - animations", 14, 185, false),
  center("Now go roll for initiative!", 18, 130, true),
].join("\n");

const objs = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objs.forEach((body, i) => {
  offsets.push(pdf.length);
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
});
const xref = pdf.length;
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
for (const o of offsets) pdf += `${String(o).padStart(10, "0")} 00000 n \n`;
pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

const dest = path.join(__dirname, "..", "certificate.pdf");
fs.writeFileSync(dest, pdf, "binary");
console.log("wrote", dest, pdf.length, "bytes");

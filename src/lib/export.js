import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function downloadCsv(filename, rows) {
  const table = rows.length && !Array.isArray(rows[0])
    ? [Object.keys(rows[0]), ...rows.map((row) => Object.values(row))]
    : rows;
  const csv = table
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
        .join(",")
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function downloadPdf({ title, subtitle, head, body, filename, notes = [] }) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(title, 14, 18);
  doc.setFontSize(10);
  doc.setTextColor(80);
  const lines = doc.splitTextToSize(subtitle, 180);
  doc.text(lines, 14, 26);
  let startY = 28 + lines.length * 5;
  autoTable(doc, {
    startY,
    head: [head],
    body,
    styles: { fontSize: 9, cellPadding: 2.5 },
    headStyles: { fillColor: [20, 83, 45] },
  });
  let y = doc.lastAutoTable.finalY + 8;
  doc.setTextColor(60);
  notes.forEach((note) => {
    const wrapped = doc.splitTextToSize(note, 180);
    if (y > 270) {
      doc.addPage();
      y = 18;
    }
    doc.text(wrapped, 14, y);
    y += wrapped.length * 5 + 2;
  });
  doc.save(filename);
}

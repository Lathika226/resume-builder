import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportToPDF(elementId, filename = 'Resume.pdf') {
  const el = document.getElementById(elementId);
  if (!el) throw new Error('Preview element not found');

  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    windowWidth: el.scrollWidth,
    windowHeight: el.scrollHeight,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = pdf.internal.pageSize.getWidth();   // 210mm
  const pageH = pdf.internal.pageSize.getHeight();  // 297mm
  const imgW = pageW;
  const imgH = (canvas.height * pageW) / canvas.width;

  let remaining = imgH;
  let page = 0;

  while (remaining > 0) {
    if (page > 0) pdf.addPage();
    // Render full image offset so each page shows the correct slice
    pdf.addImage(imgData, 'PNG', 0, -(page * pageH), imgW, imgH);
    remaining -= pageH;
    page++;
  }

  pdf.save(filename);
}

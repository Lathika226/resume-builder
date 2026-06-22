import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportToPDF(elementId, filename = 'Resume.pdf') {
  const el = document.getElementById(elementId);
  if (!el) throw new Error('Preview element not found');

  // Clone the element to render it in a clean, off-screen wrapper
  const clone = el.cloneNode(true);

  // Match the exact dimensions of the live preview element
  const liveWidth = el.offsetWidth || 800;
  const liveHeight = el.offsetHeight || 1130;

  // Style the clone to be visible but off-screen to avoid scroll/relative positioning bugs
  clone.style.position = 'absolute';
  clone.style.top = '-9999px';
  clone.style.left = '-9999px';
  clone.style.width = `${liveWidth}px`;
  clone.style.height = 'auto'; // Let it auto-expand to show all content
  clone.style.minHeight = `${liveHeight}px`;
  clone.style.display = 'block';
  clone.style.visibility = 'visible';
  clone.style.background = '#ffffff';

  // Append clone to body to ensure CSS styles/fonts apply
  document.body.appendChild(clone);

  try {
    const canvas = await html2canvas(clone, {
      scale: 2, // Retain high resolution/quality
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
      scrollX: 0,
      scrollY: 0,
    });

    const imgData = canvas.toDataURL('image/png');
    
    if (canvas.width <= 1 || canvas.height <= 1) {
      throw new Error('Canvas rendering resulted in an empty image.');
    }

    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    const pageW = pdf.internal.pageSize.getWidth();   // 210mm
    const pageH = pdf.internal.pageSize.getHeight();  // 297mm
    const imgW = pageW;
    
    // Calculate the scale factor to fit the live width into A4 width (210mm)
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
  } finally {
    // Clean up clone
    document.body.removeChild(clone);
  }
}

import React, { useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function PDFDownload({ previewRef, name }) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    const el = previewRef.current;
    if (!el) return;

    setLoading(true);
    try {
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const ratio = canvas.width / canvas.height;
      const imgW = pageW;
      const imgH = pageW / ratio;

      let posY = 0;
      let heightLeft = imgH;

      pdf.addImage(imgData, 'PNG', 0, posY, imgW, imgH);
      heightLeft -= pageH;

      while (heightLeft > 0) {
        posY -= pageH;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, posY, imgW, imgH);
        heightLeft -= pageH;
      }

      const filename = name ? `${name.replace(/\s+/g, '_')}_Resume.pdf` : 'Resume.pdf';
      pdf.save(filename);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="
        flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm
        transition-all duration-200 shadow-md
        disabled:opacity-60 disabled:cursor-not-allowed
      "
      style={{
        background: loading
          ? '#a5b4fc'
          : 'linear-gradient(135deg, #4338ca 0%, #6366f1 100%)',
        color: '#fff',
      }}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          Generating PDF…
        </>
      ) : (
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download PDF
        </>
      )}
    </button>
  );
}

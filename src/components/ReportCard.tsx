import React, { useState } from 'react';
import Page1 from './Page1';
import Page2 from './Page2';
import Page3 from './Page3';
import Page4 from './Page4';
import Page5 from './Page5';
import html2canvas from 'html2canvas';
import { Document, Packer, Paragraph, ImageRun } from 'docx';
import { saveAs } from 'file-saver';
import { jsPDF } from 'jspdf';
import { FileText, FileDown } from 'lucide-react';

export default function ReportCard() {
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState('');

  const waitForAssets = async () => {
    setExportStatus('Loading fonts...');
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise(resolve => setTimeout(resolve, 2000)) // 2s timeout for fonts
      ]);
    } catch (e) {
      console.warn('Font loading timed out');
    }
    
    setExportStatus('Loading images...');
    const images = Array.from(document.querySelectorAll('img'));
    await Promise.all(images.map(img => {
      if (img.complete) return Promise.resolve();
      return new Promise(resolve => {
        const timeout = setTimeout(resolve, 3000); // 3s timeout per image
        img.onload = () => { clearTimeout(timeout); resolve(null); };
        img.onerror = () => { clearTimeout(timeout); resolve(null); };
      });
    }));
  };

  const isImageBlank = (dataUrl: string): Promise<boolean> => {
    if (!dataUrl || dataUrl === 'data:,') return Promise.resolve(true);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(true);
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        
        let isBlank = true;
        // Sample every 4th pixel (16 bytes) to ensure we don't miss thin text
        for (let i = 0; i < imageData.length; i += 16) {
          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];
          const a = imageData[i + 3];
          
          // If pixel is not transparent and not white (allowing for slight off-white)
          if (a > 0 && (r < 250 || g < 250 || b < 250)) {
            isBlank = false;
            break;
          }
        }
        resolve(isBlank);
      };
      img.onerror = () => resolve(true);
      img.src = dataUrl;
    });
  };

  const capturePages = async (): Promise<string[]> => {
    await waitForAssets();
    
    setExportStatus('Preparing layout...');
    document.body.classList.add('exporting');
    await new Promise(resolve => setTimeout(resolve, 300)); // Wait for styles to apply

    try {
      // Scroll to top to ensure html2canvas captures everything correctly
      const originalScrollY = window.scrollY;
      window.scrollTo(0, 0);

      const pages = document.querySelectorAll('.page-container');
      const capturedImages: string[] = [];

      for (let i = 0; i < pages.length; i++) {
        setExportStatus(`Capturing page ${i + 1} of ${pages.length}...`);
        const page = pages[i] as HTMLElement;
        
        let dataUrl = '';
        let blank = true;
        
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const canvas = await html2canvas(page, {
              scale: 2,
              useCORS: true,
              logging: false,
              backgroundColor: '#ffffff',
            });
            
            dataUrl = canvas.toDataURL('image/png');

            blank = await isImageBlank(dataUrl);
            if (!blank) break;
            
            console.warn(`Page ${i + 1} attempt ${attempt + 1} was blank. Retrying...`);
            await new Promise(resolve => setTimeout(resolve, 500));
          } catch (err) {
            console.error(`Error capturing page ${i + 1} attempt ${attempt + 1}:`, err);
          }
        }

        if (blank) {
          window.scrollTo(0, originalScrollY);
          throw new Error(`Page ${i + 1} captured as blank after 3 attempts. Export aborted.`);
        }

        capturedImages.push(dataUrl);
      }

      window.scrollTo(0, originalScrollY);
      return capturedImages;
    } finally {
      document.body.classList.remove('exporting');
    }
  };

  const exportToDocx = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportStatus('Starting Word export...');
    
    try {
      const images = await capturePages();
      setExportStatus('Generating Word document...');

      const sections = images.map((imgData) => {
        const base64Data = imgData.replace(/^data:image\/png;base64,/, "");
        const binaryString = window.atob(base64Data);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }

        return {
          properties: {
            page: {
              size: {
                width: 11906, // A4 width in twips
                height: 16838, // A4 height in twips
              },
              margin: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
          },
          children: [
            new Paragraph({
              children: [
                new ImageRun({
                  data: bytes,
                  transformation: {
                    width: 794, // A4 width in pixels at 96 DPI
                    height: 1123, // A4 height in pixels at 96 DPI
                  },
                  type: 'png'
                }),
              ],
            }),
          ],
        };
      });

      const doc = new Document({ sections });
      const blob = await Packer.toBlob(doc);
      saveAs(blob, 'Report_Card.docx');
      setExportStatus('Export complete!');
    } catch (error: any) {
      console.error('Export failed:', error);
      alert(error.message || 'Failed to export to Word. Please try again.');
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportStatus('');
      }, 2000);
    }
  };

  const exportToPdf = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportStatus('Starting PDF export...');
    
    try {
      const images = await capturePages();
      setExportStatus('Generating PDF document...');
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      images.forEach((imgData, index) => {
        if (index > 0) {
          pdf.addPage();
        }
        // A4 size in mm is 210 x 297
        pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
      });

      pdf.save('Report_Card.pdf');
      setExportStatus('Export complete!');
    } catch (error: any) {
      console.error('Export failed:', error);
      alert(error.message || 'Failed to export to PDF. Please try again.');
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportStatus('');
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-12 relative">
      <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-3">
        <div className="flex gap-3">
          <button
            onClick={exportToDocx}
            disabled={isExporting}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FileText size={18} />
            <span className="font-medium">Export to Word (.docx)</span>
          </button>
          <button
            onClick={exportToPdf}
            disabled={isExporting}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FileDown size={18} />
            <span className="font-medium">Export to PDF (.pdf)</span>
          </button>
        </div>
        {isExporting && (
          <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm border border-slate-200 text-sm font-medium text-slate-700 animate-pulse">
            {exportStatus}
          </div>
        )}
      </div>
      <Page1 />
      <Page2 />
      <Page3 />
      <Page4 />
      <Page5 />
    </div>
  );
}

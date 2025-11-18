import React, { useState, useEffect } from 'react';
import { useLocation } from '@docusaurus/router';
import styles from './styles.module.css';

export default function PDFDownloadButton(): React.JSX.Element {
  const location = useLocation();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);
  const [pageTitle, setPageTitle] = useState<string>('Documentation');
  
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    
    // Get title from the page
    const titleElement = document.querySelector('h1') || 
                         document.querySelector('.theme-doc-markdown h1') ||
                         document.querySelector('article h1');
    if (titleElement) {
      setPageTitle(titleElement.textContent || 'Documentation');
    } else {
      // Fallback: get from document title
      const docTitle = document.title.split('|')[0].trim();
      setPageTitle(docTitle || 'Documentation');
    }
  }, [location]);

  const generatePDFFromContent = async (
    contentElements: HTMLElement[],
    title: string,
    filename: string
  ) => {
    const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf')
    ]);

    // Create a temporary container for PDF generation
    const pdfContainer = document.createElement('div');
    pdfContainer.style.position = 'absolute';
    pdfContainer.style.left = '-9999px';
    pdfContainer.style.width = '210mm';
    pdfContainer.style.padding = '20mm';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    pdfContainer.style.fontSize = '12pt';
    pdfContainer.style.lineHeight = '1.6';
    pdfContainer.style.color = '#333333';
    
    // Add title
    const titleDiv = document.createElement('div');
    titleDiv.style.fontSize = '24pt';
    titleDiv.style.fontWeight = 'bold';
    titleDiv.style.marginBottom = '30px';
    titleDiv.style.paddingBottom = '10px';
    titleDiv.style.borderBottom = '2px solid #2e8555';
    titleDiv.textContent = title;
    pdfContainer.appendChild(titleDiv);

    // Append all content elements
    contentElements.forEach((content, index) => {
      const clonedContent = content.cloneNode(true) as HTMLElement;
      
      // Remove elements we don't want in PDF
      const elementsToRemove = clonedContent.querySelectorAll(
        '.theme-edit-this-page, .table-of-contents, .margin-bottom--md:has(button), .docusaurus-mermaid-container, button, .pdfButtonContainer, nav, .navbar, footer'
      );
      elementsToRemove.forEach(el => el.remove());

      // Add page break before each new section (except first)
      if (index > 0) {
        const pageBreak = document.createElement('div');
        pageBreak.style.pageBreakBefore = 'always';
        pageBreak.style.height = '20px';
        pdfContainer.appendChild(pageBreak);
      }

      clonedContent.classList.add('pdf-content');
      pdfContainer.appendChild(clonedContent);
    });

    // Apply PDF-friendly styles
    const style = document.createElement('style');
    style.textContent = `
      .pdf-content h1 {
        font-size: 20pt;
        margin-top: 24px;
        margin-bottom: 12px;
        color: #2e8555;
        page-break-after: avoid;
      }
      .pdf-content h2 {
        font-size: 18pt;
        margin-top: 20px;
        margin-bottom: 10px;
        color: #2e8555;
        page-break-after: avoid;
      }
      .pdf-content h3 {
        font-size: 16pt;
        margin-top: 16px;
        margin-bottom: 8px;
        page-break-after: avoid;
      }
      .pdf-content h4, .pdf-content h5, .pdf-content h6 {
        font-size: 14pt;
        margin-top: 12px;
        margin-bottom: 6px;
        page-break-after: avoid;
      }
      .pdf-content p {
        margin: 12px 0;
        page-break-inside: avoid;
      }
      .pdf-content code {
        background-color: #f5f5f5;
        padding: 2px 6px;
        border-radius: 3px;
        font-family: 'Courier New', monospace;
        font-size: 11pt;
      }
      .pdf-content pre {
        background-color: #f5f5f5;
        padding: 12px;
        border-radius: 4px;
        overflow-x: auto;
        margin: 12px 0;
        page-break-inside: avoid;
      }
      .pdf-content pre code {
        background-color: transparent;
        padding: 0;
      }
      .pdf-content ul, .pdf-content ol {
        margin: 12px 0;
        padding-left: 30px;
      }
      .pdf-content li {
        margin: 6px 0;
        page-break-inside: avoid;
      }
      .pdf-content blockquote {
        border-left: 4px solid #2e8555;
        padding-left: 16px;
        margin: 12px 0;
        color: #666;
        page-break-inside: avoid;
      }
      .pdf-content a {
        color: #2e8555;
        text-decoration: none;
      }
      .pdf-content img {
        max-width: 100%;
        height: auto;
        margin: 12px 0;
        page-break-inside: avoid;
      }
      .pdf-content table {
        border-collapse: collapse;
        width: 100%;
        margin: 12px 0;
        page-break-inside: avoid;
      }
      .pdf-content th, .pdf-content td {
        border: 1px solid #ddd;
        padding: 8px;
        text-align: left;
      }
      .pdf-content th {
        background-color: #f5f5f5;
        font-weight: bold;
      }
    `;
    document.head.appendChild(style);
    
    // Temporarily add to DOM
    document.body.appendChild(pdfContainer);

    // Wait for styles to apply
    await new Promise(resolve => setTimeout(resolve, 200));

    // Convert to canvas
    const canvas = await html2canvas(pdfContainer, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: pdfContainer.scrollWidth,
      height: pdfContainer.scrollHeight,
      windowWidth: pdfContainer.scrollWidth,
      windowHeight: pdfContainer.scrollHeight,
    });

    // Calculate PDF dimensions (A4 in mm)
    const pdfWidth = 210;
    const pdfHeight = 297;
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = imgWidth / imgHeight;
    
    let finalWidth = pdfWidth;
    let finalHeight = pdfWidth / ratio;
    
    if (finalHeight > pdfHeight) {
      finalHeight = pdfHeight;
      finalWidth = pdfHeight * ratio;
    }

    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Add image to PDF (split across pages if needed)
    const pageHeight = pdf.internal.pageSize.getHeight();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgData = canvas.toDataURL('image/png', 0.95);
    
    let heightLeft = finalHeight;
    let position = 0;
    const pageMargin = 10;

    // First page
    pdf.addImage(
      imgData, 
      'PNG', 
      (pageWidth - finalWidth) / 2, 
      position + pageMargin, 
      finalWidth, 
      finalHeight,
      undefined,
      'FAST'
    );
    
    heightLeft -= (pageHeight - pageMargin * 2);

    // Additional pages if needed
    while (heightLeft > 0) {
      position = heightLeft - finalHeight;
      pdf.addPage();
      pdf.addImage(
        imgData, 
        'PNG', 
        (pageWidth - finalWidth) / 2, 
        position + pageMargin, 
        finalWidth, 
        finalHeight,
        undefined,
        'FAST'
      );
      heightLeft -= (pageHeight - pageMargin * 2);
    }

    // Save PDF
    pdf.save(`${filename}.pdf`);

    // Clean up
    document.body.removeChild(pdfContainer);
    document.head.removeChild(style);
  };

  const handleDownloadPDF = async () => {
    if (typeof window === 'undefined') {
      return;
    }
    
    setIsGenerating(true);
    
    try {
      // Try multiple selectors to find content element (works for both docs and assets-guide)
      const contentSelectors = [
        '.theme-doc-markdown',
        'article .markdown',
        'article',
        '[class*="markdown"]',
        'main article',
      ];
      
      let contentElement: HTMLElement | null = null;
      for (const selector of contentSelectors) {
        const found = document.querySelector(selector) as HTMLElement;
        if (found && found.textContent && found.textContent.trim().length > 50) {
          contentElement = found;
          break;
        }
      }
      
      if (!contentElement) {
        throw new Error('Content element not found');
      }

      await generatePDFFromContent([contentElement], pageTitle, 
        pageTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'document');
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert(`Failed to generate PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadAllPDF = async () => {
    if (typeof window === 'undefined') {
      return;
    }
    
    setIsGeneratingAll(true);
    
    try {
      console.log('Fetching docs.md file...');
      
      // Try to fetch docs.md from root first, then static folder
      let response = await fetch('/docs.md');
      
      // If not found, try static folder
      if (!response.ok) {
        console.log('Trying /static/docs.md...');
        response = await fetch('/static/docs.md');
      }
      
      if (!response.ok) {
        throw new Error(`Failed to fetch docs.md: HTTP ${response.status}. Please ensure docs.md exists in the static folder.`);
      }
      
      const markdownContent = await response.text();
      
      if (!markdownContent || markdownContent.length === 0) {
        throw new Error('docs.md file is empty');
      }
      
      console.log(`Loaded docs.md (${markdownContent.length} characters)`);
      console.log('Converting markdown to HTML...');
      
      // Dynamically import marked for markdown parsing
      const markedModule = await import('marked');
      
      // Handle different marked versions
      let htmlContent: string;
      
      // marked v17+ exports as { marked }
      if (markedModule.marked) {
        const marked = markedModule.marked;
        htmlContent = await marked.parse(markdownContent, {
          breaks: true,
          gfm: true,
        });
      } 
      // Fallback for older versions
      else {
        const marked = (markedModule as any).default || markedModule;
        if (typeof marked === 'function') {
          htmlContent = marked(markdownContent, { breaks: true, gfm: true });
        } else if (marked && typeof marked.parse === 'function') {
          htmlContent = await marked.parse(markdownContent, {
            breaks: true,
            gfm: true,
          });
        } else {
          throw new Error('Could not initialize marked parser');
        }
      }
      
      console.log('Generating PDF from HTML...');
      
      // Create a styled HTML document for PDF
      const styledHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            @page {
              margin: 20mm;
              size: A4;
            }
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
              font-size: 12pt;
              line-height: 1.6;
              color: #333;
              max-width: 100%;
              margin: 0;
              padding: 20px;
              background-color: #fff;
            }
            h1 {
              font-size: 24pt;
              margin-top: 0;
              margin-bottom: 20px;
              padding-bottom: 10px;
              border-bottom: 2px solid #2e8555;
              page-break-after: avoid;
            }
            h2 {
              font-size: 20pt;
              margin-top: 24px;
              margin-bottom: 12px;
              color: #2e8555;
              page-break-after: avoid;
            }
            h3 {
              font-size: 16pt;
              margin-top: 20px;
              margin-bottom: 10px;
              page-break-after: avoid;
            }
            h4, h5, h6 {
              font-size: 14pt;
              margin-top: 16px;
              margin-bottom: 8px;
              page-break-after: avoid;
            }
            p {
              margin: 12px 0;
              page-break-inside: avoid;
            }
            code {
              background-color: #f5f5f5;
              padding: 2px 6px;
              border-radius: 3px;
              font-family: 'Courier New', monospace;
              font-size: 11pt;
            }
            pre {
              background-color: #f5f5f5;
              padding: 12px;
              border-radius: 4px;
              overflow-x: auto;
              margin: 12px 0;
              page-break-inside: avoid;
            }
            pre code {
              background-color: transparent;
              padding: 0;
            }
            ul, ol {
              margin: 12px 0;
              padding-left: 30px;
            }
            li {
              margin: 6px 0;
              page-break-inside: avoid;
            }
            blockquote {
              border-left: 4px solid #2e8555;
              padding-left: 16px;
              margin: 12px 0;
              color: #666;
              page-break-inside: avoid;
            }
            a {
              color: #2e8555;
              text-decoration: none;
            }
            img {
              max-width: 100%;
              height: auto;
              margin: 12px 0;
              page-break-inside: avoid;
            }
            table {
              border-collapse: collapse;
              width: 100%;
              margin: 12px 0;
              page-break-inside: avoid;
            }
            th, td {
              border: 1px solid #ddd;
              padding: 8px;
              text-align: left;
            }
            th {
              background-color: #f5f5f5;
              font-weight: bold;
            }
            hr {
              margin: 20px 0;
              border: none;
              border-top: 2px solid #ddd;
            }
            /* Hide HTML comments */
            comment {
              display: none;
            }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
        </html>
      `;

      // Create a temporary iframe to render the HTML
      const iframe = document.createElement('iframe');
      iframe.style.position = 'absolute';
      iframe.style.left = '-9999px';
      iframe.style.width = '210mm';
      iframe.style.height = '297mm';
      document.body.appendChild(iframe);

      // Wait for iframe to load
      await new Promise<void>((resolve) => {
        iframe.onload = () => resolve();
        iframe.srcdoc = styledHTML;
      });

      // Wait a bit for rendering
      await new Promise(resolve => setTimeout(resolve, 500));

      // Get iframe content
      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!iframeDoc) {
        throw new Error('Could not access iframe content');
      }

      // Use html2canvas to convert to image, then jsPDF
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf')
      ]);
      
      const canvas = await html2canvas(iframeDoc.body, {
        scale: 2,
        useCORS: true,
        logging: false,
        width: iframeDoc.body.scrollWidth,
        height: iframeDoc.body.scrollHeight,
        backgroundColor: '#ffffff',
      });

      // Calculate PDF dimensions (A4)
      const pdfWidth = 210; // A4 width in mm
      const pdfHeight = 297; // A4 height in mm
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = imgWidth / imgHeight;
      
      let finalWidth = pdfWidth;
      let finalHeight = pdfWidth / ratio;
      
      if (finalHeight > pdfHeight) {
        finalHeight = pdfHeight;
        finalWidth = pdfHeight * ratio;
      }

      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      // Add image to PDF (split across pages if needed)
      const pageHeight = pdf.internal.pageSize.getHeight();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgData = canvas.toDataURL('image/png', 0.95);
      
      let heightLeft = finalHeight;
      let position = 0;
      const pageMargin = 10;

      // First page
      pdf.addImage(
        imgData, 
        'PNG', 
        (pageWidth - finalWidth) / 2, 
        position + pageMargin, 
        finalWidth, 
        finalHeight,
        undefined,
        'FAST'
      );
      
      heightLeft -= (pageHeight - pageMargin * 2);

      // Additional pages if needed
      while (heightLeft > 0) {
        position = heightLeft - finalHeight;
        pdf.addPage();
        pdf.addImage(
          imgData, 
          'PNG', 
          (pageWidth - finalWidth) / 2, 
          position + pageMargin, 
          finalWidth, 
          finalHeight,
          undefined,
          'FAST'
        );
        heightLeft -= (pageHeight - pageMargin * 2);
      }

      // Save PDF
      pdf.save('complete-documentation.pdf');

      // Clean up
      document.body.removeChild(iframe);
      
      console.log('✅ PDF generated successfully!');
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert(`Failed to generate PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsGeneratingAll(false);
    }
  };

  return (
    <div className={styles.buttonContainer}>
      <button
        className={styles.pdfButton}
        onClick={handleDownloadPDF}
        disabled={isGenerating || isGeneratingAll}
        title="Download this page as PDF"
      >
        {isGenerating ? (
          <>
            <span className={styles.spinner}></span>
            Generating...
          </>
        ) : (
          <>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Page PDF
          </>
        )}
      </button>
      
      <button
        className={`${styles.pdfButton} ${styles.pdfButtonAll}`}
        onClick={handleDownloadAllPDF}
        disabled={isGenerating || isGeneratingAll}
        title="Download all documentation as PDF"
      >
        {isGeneratingAll ? (
          <>
            <span className={styles.spinner}></span>
            Generating All...
          </>
        ) : (
          <>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download All Docs PDF
          </>
        )}
      </button>
    </div>
  );
}

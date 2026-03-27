'use client';

/**
 * Client-side PDF text extraction using pdfjs-dist.
 * We use the ES module build so it works with Next.js bundler.
 */
export async function extractTextFromPDF(file: File): Promise<string> {
    // Dynamic import for client-side only
    const pdfjsLib = await import('pdfjs-dist');

    // Use the bundled worker
    pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    const textParts: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
            .map((item) => ('str' in item ? item.str : ''))
            .join(' ');
        textParts.push(pageText);
    }

    return textParts.join('\n\n');
}

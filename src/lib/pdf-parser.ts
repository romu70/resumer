import fs from 'fs';
import pdf from 'pdf-parse';

export interface ParsedPDF {
  text: string;
  numPages: number;
  info: any;
  hasImages: boolean;
}

export async function parsePDF(filePath: string): Promise<ParsedPDF> {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);

    // Check for images in the PDF by looking for image-related keywords in the raw content
    const pdfString = dataBuffer.toString('binary');
    const hasImages = /\/Type\s*\/XObject/.test(pdfString) && /\/Subtype\s*\/Image/.test(pdfString);

    return {
      text: data.text,
      numPages: data.numpages,
      info: data.info,
      hasImages,
    };
  } catch (error) {
    throw new Error(`Failed to parse PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

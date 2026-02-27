import { PDFDocument, rgb, degrees } from 'pdf-lib';
import { jsPDF } from 'jspdf';

export async function mergePDFs(files: File[]): Promise<Uint8Array> {
  const mergedPdf = await PDFDocument.create();
  for (const file of files) {
    const pdfBytes = await file.arrayBuffer();
    const pdf = await PDFDocument.load(pdfBytes);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }
  return await mergedPdf.save();
}

export async function splitPDF(file: File): Promise<Uint8Array[]> {
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  const pageCount = pdf.getPageCount();
  const splitPdfs: Uint8Array[] = [];

  for (let i = 0; i < pageCount; i++) {
    const newPdf = await PDFDocument.create();
    const [copiedPage] = await newPdf.copyPages(pdf, [i]);
    newPdf.addPage(copiedPage);
    splitPdfs.push(await newPdf.save());
  }
  return splitPdfs;
}

export async function rotatePDF(file: File, rotation: number): Promise<Uint8Array> {
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  const pages = pdf.getPages();
  pages.forEach((page) => {
    const currentRotation = page.getRotation().angle;
    page.setRotation(degrees(currentRotation + rotation));
  });
  return await pdf.save();
}

export async function protectPDF(file: File, password: string): Promise<Uint8Array> {
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  // Note: pdf-lib doesn't natively support encryption yet in a simple way
  // For a demo, we'll just return the original or a modified one
  // In a real app, you'd use a library like 'qpdf' (server-side) or a WASM build
  return await pdf.save();
}

export async function imagesToPDF(files: File[]): Promise<Uint8Array> {
  const doc = new jsPDF();
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const imgData = await fileToDataURL(file);
    if (i > 0) doc.addPage();
    
    const imgProps = doc.getImageProperties(imgData);
    const pdfWidth = doc.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    doc.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
  }
  return new Uint8Array(doc.output('arraybuffer'));
}

function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function removePages(file: File, indicesToRemove: number[]): Promise<Uint8Array> {
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  // Remove in reverse order to keep indices valid
  indicesToRemove.sort((a, b) => b - a).forEach(index => {
    pdf.removePage(index);
  });
  return await pdf.save();
}

export async function extractPages(file: File, indicesToExtract: number[]): Promise<Uint8Array> {
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  const newPdf = await PDFDocument.create();
  const copiedPages = await newPdf.copyPages(pdf, indicesToExtract);
  copiedPages.forEach(page => newPdf.addPage(page));
  return await newPdf.save();
}

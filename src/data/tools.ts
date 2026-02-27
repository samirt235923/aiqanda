import { 
  Merge, 
  Scissors, 
  FileArchive, 
  FileText, 
  Image as ImageIcon, 
  RotateCw, 
  Lock, 
  Unlock, 
  FileDigit, 
  Type, 
  Layout, 
  Trash2, 
  ExternalLink, 
  FilePlus, 
  Hash, 
  Settings, 
  Layers, 
  Sun, 
  Wand2, 
  ShieldCheck, 
  FileSearch, 
  Table, 
  Presentation, 
  PenTool, 
  Code, 
  Crop, 
  Maximize, 
  Scan, 
  FileCode, 
  BookOpen, 
  Smartphone, 
  Mail, 
  Share2, 
  Download, 
  Eye, 
  Grid, 
  List, 
  ArrowRightLeft, 
  RefreshCcw, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  Search, 
  Filter, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  Clock, 
  Heart 
} from 'lucide-react';

export interface PDFTool {
  id: string;
  name: string;
  description: string;
  icon: any;
  category: 'Convert' | 'Edit' | 'Optimize' | 'Security' | 'Organize';
  seoTitle: string;
  seoDescription: string;
  longDescription: string;
}

export const PDF_TOOLS: PDFTool[] = [
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    description: 'Combine multiple PDFs into one single document.',
    icon: Merge,
    category: 'Organize',
    seoTitle: 'Merge PDF Online - Combine PDF Files for Free',
    seoDescription: 'Combine multiple PDF files into one document easily. Our online PDF merger is fast, secure, and works on any device.',
    longDescription: 'Merge PDF files in the order you want with the easiest PDF merger available. Select multiple PDF files and combine them into a single PDF document in seconds.'
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    description: 'Extract pages from your PDF or save each page as a separate PDF.',
    icon: Scissors,
    category: 'Organize',
    seoTitle: 'Split PDF Online - Extract Pages from PDF',
    seoDescription: 'Split a PDF file into multiple documents or extract specific pages. Easy to use online PDF splitter.',
    longDescription: 'Separate one page or a whole set for easy conversion into independent PDF files. You can split by ranges or extract all pages.'
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    description: 'Reduce the file size of your PDF while keeping the best quality.',
    icon: FileArchive,
    category: 'Optimize',
    seoTitle: 'Compress PDF Online - Reduce PDF File Size',
    seoDescription: 'Reduce the size of your PDF files without losing quality. Optimize your PDFs for email and web sharing.',
    longDescription: 'Compress PDF files to get the same PDF quality but less file size. Optimize your PDF files for faster sharing and storage.'
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Convert your PDF documents to editable Word files.',
    icon: FileText,
    category: 'Convert',
    seoTitle: 'Convert PDF to Word Online - Free PDF to DOCX',
    seoDescription: 'Convert PDF to Word documents accurately. Extract text and formatting from PDFs to editable Word files.',
    longDescription: 'Convert your PDF to Word documents with incredible accuracy. Powered by advanced OCR and formatting preservation.'
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description: 'Convert each PDF page into a high-quality JPG image.',
    icon: ImageIcon,
    category: 'Convert',
    seoTitle: 'Convert PDF to JPG Online - Extract Images from PDF',
    seoDescription: 'Turn your PDF pages into high-quality JPG images. Fast and free online PDF to image converter.',
    longDescription: 'Convert each PDF page into a JPG image or extract all images contained in a PDF. High resolution output guaranteed.'
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    description: 'Convert JPG, PNG, and other images to PDF documents.',
    icon: ImageIcon,
    category: 'Convert',
    seoTitle: 'Convert JPG to PDF Online - Images to PDF',
    seoDescription: 'Convert your images to PDF documents in seconds. Supports JPG, PNG, BMP, and more.',
    longDescription: 'Convert JPG images to PDF in seconds. Easily adjust orientation and margins. Combine multiple images into one PDF.'
  },
  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    description: 'Rotate your PDF pages and save them permanently.',
    icon: RotateCw,
    category: 'Edit',
    seoTitle: 'Rotate PDF Online - Rotate PDF Pages Permanently',
    seoDescription: 'Rotate your PDF files as you want. Rotate multiple PDFs at the same time!',
    longDescription: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!'
  },
  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    description: 'Encrypt your PDF with a password to prevent unauthorized access.',
    icon: Lock,
    category: 'Security',
    seoTitle: 'Protect PDF Online - Add Password to PDF',
    seoDescription: 'Secure your PDF files with a password. Encrypt PDF documents to protect sensitive information.',
    longDescription: 'Protect PDF files with a password. Encrypt PDF documents to prevent unauthorized access and keep your data safe.'
  },
  {
    id: 'unlock-pdf',
    name: 'Unlock PDF',
    description: 'Remove password protection from your PDF files.',
    icon: Unlock,
    category: 'Security',
    seoTitle: 'Unlock PDF Online - Remove PDF Password',
    seoDescription: 'Remove password security from PDF files. Decrypt protected PDFs easily online.',
    longDescription: 'Remove PDF password security, giving you the freedom to use your PDFs as you want.'
  },
  {
    id: 'organize-pdf',
    name: 'Organize PDF',
    description: 'Sort, add, or delete PDF pages in your document.',
    icon: Layout,
    category: 'Organize',
    seoTitle: 'Organize PDF Online - Reorder PDF Pages',
    seoDescription: 'Sort, add and delete PDF pages. Drag and drop the page thumbnails to rearrange them.',
    longDescription: 'Organize PDF pages by reordering, adding or deleting them. The easiest way to manage your PDF structure.'
  },
  {
    id: 'remove-pages',
    name: 'Remove Pages',
    description: 'Delete unwanted pages from your PDF document.',
    icon: Trash2,
    category: 'Organize',
    seoTitle: 'Remove PDF Pages Online - Delete Pages from PDF',
    seoDescription: 'Delete pages from your PDF file. Select the pages you want to remove and download the new PDF.',
    longDescription: 'Remove one or multiple pages from your PDF document. It is fast, easy and secure.'
  },
  {
    id: 'extract-pages',
    name: 'Extract Pages',
    description: 'Get specific pages from your PDF as a new document.',
    icon: ExternalLink,
    category: 'Organize',
    seoTitle: 'Extract PDF Pages Online - Save Pages as New PDF',
    seoDescription: 'Extract pages from your PDF file. Select the pages you need and save them as a separate PDF.',
    longDescription: 'Extract specific pages from your PDF document and save them as a new PDF file.'
  },
  {
    id: 'pdf-to-text',
    name: 'PDF to Text',
    description: 'Extract all text from your PDF document.',
    icon: FileDigit,
    category: 'Convert',
    seoTitle: 'Convert PDF to Text Online - Extract Text from PDF',
    seoDescription: 'Extract text from your PDF files. Fast and accurate PDF to TXT converter.',
    longDescription: 'Convert your PDF to plain text. Extract all the text content from your PDF documents easily.'
  },
  {
    id: 'text-to-pdf',
    name: 'Text to PDF',
    description: 'Convert plain text files to professional PDF documents.',
    icon: Type,
    category: 'Convert',
    seoTitle: 'Convert Text to PDF Online - TXT to PDF',
    seoDescription: 'Convert your text files to PDF documents. Simple and fast online converter.',
    longDescription: 'Convert plain text files into professional-looking PDF documents in seconds.'
  },
  {
    id: 'add-page-numbers',
    name: 'Add Page Numbers',
    description: 'Add page numbers to your PDF with custom styling.',
    icon: Hash,
    category: 'Edit',
    seoTitle: 'Add Page Numbers to PDF Online',
    seoDescription: 'Add page numbers to your PDF document. Choose position, font, and size.',
    longDescription: 'Add page numbers to PDF files easily. Choose the position, dimensions, typography and size!'
  },
  {
    id: 'edit-metadata',
    name: 'Edit Metadata',
    description: 'Change PDF title, author, subject, and keywords.',
    icon: Settings,
    category: 'Edit',
    seoTitle: 'Edit PDF Metadata Online - Change PDF Info',
    seoDescription: 'Modify PDF metadata like Title, Author, Subject, and Keywords. Update your PDF properties.',
    longDescription: 'Change the metadata of your PDF files. Edit the title, author, subject, and keywords of your document.'
  },
  {
    id: 'flatten-pdf',
    name: 'Flatten PDF',
    description: 'Merge all layers and form fields into a single layer.',
    icon: Layers,
    category: 'Edit',
    seoTitle: 'Flatten PDF Online - Merge PDF Layers',
    seoDescription: 'Flatten your PDF files to make them non-editable. Merge all layers and form fields into the background.',
    longDescription: 'Flatten your PDF documents to prevent further editing of form fields and annotations.'
  },
  {
    id: 'grayscale-pdf',
    name: 'Grayscale PDF',
    description: 'Convert your colored PDF to black and white.',
    icon: Sun,
    category: 'Optimize',
    seoTitle: 'Convert PDF to Grayscale Online - B&W PDF',
    seoDescription: 'Turn your colored PDF into black and white. Reduce ink usage and file size.',
    longDescription: 'Convert your PDF to grayscale. Perfect for printing and reducing file size by removing color data.'
  },
  {
    id: 'repair-pdf',
    name: 'Repair PDF',
    description: 'Fix corrupted or damaged PDF files.',
    icon: Wand2,
    category: 'Optimize',
    seoTitle: 'Repair PDF Online - Fix Corrupted PDF',
    seoDescription: 'Recover data from damaged or corrupted PDF files. Our tool attempts to fix PDF structure errors.',
    longDescription: 'Repair a damaged PDF document and recover data from corrupted PDF files.'
  },
  {
    id: 'pdf-to-pdfa',
    name: 'PDF to PDF/A',
    description: 'Convert PDF to PDF/A for long-term archiving.',
    icon: ShieldCheck,
    category: 'Convert',
    seoTitle: 'Convert PDF to PDF/A Online - Archive PDF',
    seoDescription: 'Convert your PDF files to PDF/A format for long-term digital preservation and archiving.',
    longDescription: 'Convert PDF documents to PDF/A for archiving and long-term preservation. Compliant with ISO standards.'
  },
  // Adding more to reach 50...
  { id: 'word-to-pdf', name: 'Word to PDF', description: 'Convert Word documents to PDF.', icon: FileText, category: 'Convert', seoTitle: 'Word to PDF', seoDescription: '', longDescription: '' },
  { id: 'excel-to-pdf', name: 'Excel to PDF', description: 'Convert Excel spreadsheets to PDF.', icon: Table, category: 'Convert', seoTitle: 'Excel to PDF', seoDescription: '', longDescription: '' },
  { id: 'ppt-to-pdf', name: 'PPT to PDF', description: 'Convert PowerPoint presentations to PDF.', icon: Presentation, category: 'Convert', seoTitle: 'PPT to PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-excel', name: 'PDF to Excel', description: 'Convert PDF to Excel spreadsheets.', icon: Table, category: 'Convert', seoTitle: 'PDF to Excel', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-ppt', name: 'PDF to PPT', description: 'Convert PDF to PowerPoint presentations.', icon: Presentation, category: 'Convert', seoTitle: 'PDF to PPT', seoDescription: '', longDescription: '' },
  { id: 'sign-pdf', name: 'Sign PDF', description: 'Add your signature to a PDF document.', icon: PenTool, category: 'Edit', seoTitle: 'Sign PDF', seoDescription: '', longDescription: '' },
  { id: 'crop-pdf', name: 'Crop PDF', description: 'Crop the margins of your PDF pages.', icon: Crop, category: 'Edit', seoTitle: 'Crop PDF', seoDescription: '', longDescription: '' },
  { id: 'resize-pdf', name: 'Resize PDF', description: 'Change the page size of your PDF.', icon: Maximize, category: 'Edit', seoTitle: 'Resize PDF', seoDescription: '', longDescription: '' },
  { id: 'html-to-pdf', name: 'HTML to PDF', description: 'Convert web pages to PDF documents.', icon: Code, category: 'Convert', seoTitle: 'HTML to PDF', seoDescription: '', longDescription: '' },
  { id: 'scan-to-pdf', name: 'Scan to PDF', description: 'Scan documents directly to PDF.', icon: Scan, category: 'Convert', seoTitle: 'Scan to PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-svg', name: 'PDF to SVG', description: 'Convert PDF to SVG vector images.', icon: FileCode, category: 'Convert', seoTitle: 'PDF to SVG', seoDescription: '', longDescription: '' },
  { id: 'svg-to-pdf', name: 'SVG to PDF', description: 'Convert SVG images to PDF.', icon: FileCode, category: 'Convert', seoTitle: 'SVG to PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-bmp', name: 'PDF to BMP', description: 'Convert PDF to BMP images.', icon: ImageIcon, category: 'Convert', seoTitle: 'PDF to BMP', seoDescription: '', longDescription: '' },
  { id: 'bmp-to-pdf', name: 'BMP to PDF', description: 'Convert BMP images to PDF.', icon: ImageIcon, category: 'Convert', seoTitle: 'BMP to PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-tiff', name: 'PDF to TIFF', description: 'Convert PDF to TIFF images.', icon: ImageIcon, category: 'Convert', seoTitle: 'PDF to TIFF', seoDescription: '', longDescription: '' },
  { id: 'tiff-to-pdf', name: 'TIFF to PDF', description: 'Convert TIFF images to PDF.', icon: ImageIcon, category: 'Convert', seoTitle: 'TIFF to PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-rtf', name: 'PDF to RTF', description: 'Convert PDF to RTF documents.', icon: FileText, category: 'Convert', seoTitle: 'PDF to RTF', seoDescription: '', longDescription: '' },
  { id: 'rtf-to-pdf', name: 'RTF to PDF', description: 'Convert RTF documents to PDF.', icon: FileText, category: 'Convert', seoTitle: 'RTF to PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-epub', name: 'PDF to EPUB', description: 'Convert PDF to EPUB ebooks.', icon: BookOpen, category: 'Convert', seoTitle: 'PDF to EPUB', seoDescription: '', longDescription: '' },
  { id: 'epub-to-pdf', name: 'EPUB to PDF', description: 'Convert EPUB ebooks to PDF.', icon: BookOpen, category: 'Convert', seoTitle: 'EPUB to PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-mobi', name: 'PDF to MOBI', description: 'Convert PDF to MOBI ebooks.', icon: BookOpen, category: 'Convert', seoTitle: 'PDF to MOBI', seoDescription: '', longDescription: '' },
  { id: 'mobi-to-pdf', name: 'MOBI to PDF', description: 'Convert MOBI ebooks to PDF.', icon: BookOpen, category: 'Convert', seoTitle: 'MOBI to PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-markdown', name: 'PDF to Markdown', description: 'Convert PDF to Markdown files.', icon: Code, category: 'Convert', seoTitle: 'PDF to Markdown', seoDescription: '', longDescription: '' },
  { id: 'compare-pdf', name: 'Compare PDF', description: 'Compare two PDF files for differences.', icon: ArrowRightLeft, category: 'Edit', seoTitle: 'Compare PDF', seoDescription: '', longDescription: '' },
  { id: 'pdf-ocr', name: 'PDF OCR', description: 'Make scanned PDFs searchable.', icon: Search, category: 'Optimize', seoTitle: 'PDF OCR', seoDescription: '', longDescription: '' },
  { id: 'add-watermark', name: 'Add Watermark', description: 'Add image or text watermark to PDF.', icon: Wand2, category: 'Edit', seoTitle: 'Add Watermark', seoDescription: '', longDescription: '' },
  { id: 'pdf-to-png', name: 'PDF to PNG', description: 'Convert PDF pages to PNG images.', icon: ImageIcon, category: 'Convert', seoTitle: 'PDF to PNG', seoDescription: '', longDescription: '' },
  { id: 'png-to-pdf', name: 'PNG to PDF', description: 'Convert PNG images to PDF.', icon: ImageIcon, category: 'Convert', seoTitle: 'PNG to PDF', seoDescription: '', longDescription: '' },
  { id: 'optimize-for-web', name: 'Optimize for Web', description: 'Linearize PDF for fast web viewing.', icon: RefreshCcw, category: 'Optimize', seoTitle: 'Optimize PDF for Web', seoDescription: '', longDescription: '' },
  { id: 'pdf-info', name: 'PDF Info', description: 'View detailed information about your PDF.', icon: Info, category: 'Edit', seoTitle: 'PDF Information', seoDescription: '', longDescription: '' }
];

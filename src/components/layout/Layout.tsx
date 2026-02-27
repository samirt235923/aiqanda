import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Github } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-red-600 p-1.5 rounded-lg group-hover:bg-red-700 transition-colors">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">PDFMaster</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-zinc-600 hover:text-red-600 transition-colors">All Tools</Link>
            <Link to="/#convert" className="text-sm font-medium text-zinc-600 hover:text-red-600 transition-colors">Convert</Link>
            <Link to="/#merge" className="text-sm font-medium text-zinc-600 hover:text-red-600 transition-colors">Merge</Link>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <Link 
              to="/" 
              className="bg-zinc-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all shadow-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-zinc-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <FileText className="w-6 h-6 text-red-600" />
              <span className="font-bold text-xl">PDFMaster</span>
            </Link>
            <p className="text-sm text-zinc-500 max-w-xs">
              The ultimate suite of 50+ free online PDF tools. Fast, secure, and easy to use.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-900 mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm text-zinc-600">
              <li><Link to="/" className="hover:text-red-600">Merge PDF</Link></li>
              <li><Link to="/" className="hover:text-red-600">Split PDF</Link></li>
              <li><Link to="/" className="hover:text-red-600">Compress PDF</Link></li>
              <li><Link to="/" className="hover:text-red-600">Convert PDF</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-zinc-600">
              <li><Link to="/" className="hover:text-red-600">About Us</Link></li>
              <li><Link to="/" className="hover:text-red-600">Privacy Policy</Link></li>
              <li><Link to="/" className="hover:text-red-600">Terms of Service</Link></li>
              <li><Link to="/" className="hover:text-red-600">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-900 mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-zinc-600">
              <li><a href="#" className="hover:text-red-600">Twitter</a></li>
              <li><a href="#" className="hover:text-red-600">LinkedIn</a></li>
              <li><a href="#" className="hover:text-red-600">GitHub</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-zinc-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} PDFMaster. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-zinc-400">Made with ❤️ for PDF lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

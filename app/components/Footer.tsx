import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-gray-800">BgRemover</span>
          </div>

          {/* Links */}
          <div className="flex gap-6 text-sm text-gray-600">
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-blue-500 transition-colors">Contact</a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © 2026 BgRemover. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

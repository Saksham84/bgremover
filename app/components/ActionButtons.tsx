import { Download, Upload } from 'lucide-react';

interface ActionButtonsProps {
  onDownload: () => void;
  onUploadAnother: () => void;
  disabled?: boolean;
}

export function ActionButtons({ onDownload, onUploadAnother, disabled = false }: ActionButtonsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
      <button
        onClick={onDownload}
        disabled={disabled}
        className={`px-8 py-4 rounded-xl flex items-center gap-2 transition-all
          ${disabled 
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:scale-105 active:scale-100'
          }`}
        style={{ 
          boxShadow: disabled ? 'none' : '0 4px 12px rgba(79, 70, 229, 0.3)' 
        }}
      >
        <Download className="w-5 h-5" />
        Download Image
      </button>

      <button
        onClick={onUploadAnother}
        className="px-8 py-4 bg-white border-2 border-gray-300 rounded-xl flex items-center gap-2 transition-all hover:border-blue-400 hover:bg-gray-50 active:scale-95"
        style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)' }}
      >
        <Upload className="w-5 h-5 text-gray-700" />
        Upload Another
      </button>
    </div>
  );
}

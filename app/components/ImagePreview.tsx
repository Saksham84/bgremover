import { Loader2 } from 'lucide-react';

interface ImagePreviewProps {
  originalImage: string | null;
  processedImage: string | null;
  isProcessing: boolean;
}

export function ImagePreview({ originalImage, processedImage, isProcessing }: ImagePreviewProps) {
  if (!originalImage) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Original Image */}
      <div className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}>
        <h3 className="mb-4 text-gray-700">Original</h3>
        <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden">
          <img 
            src={originalImage} 
            alt="Original" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Processed Image */}
      <div className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}>
        <h3 className="mb-4 text-gray-700">Background Removed</h3>
        <div className="relative aspect-square rounded-xl overflow-hidden" style={{
          backgroundImage: `
            linear-gradient(45deg, #e5e7eb 25%, transparent 25%),
            linear-gradient(-45deg, #e5e7eb 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #e5e7eb 75%),
            linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)
          `,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
        }}>
          {isProcessing ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white/90">
              <div className="text-center">
                <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-3" />
                <p className="text-gray-600">Processing...</p>
              </div>
            </div>
          ) : processedImage ? (
            <img 
              src={processedImage} 
              alt="Processed" 
              className="w-full h-full object-contain"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

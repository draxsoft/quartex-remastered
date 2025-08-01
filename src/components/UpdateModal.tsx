import React from 'react';
import { Download, X, RefreshCw } from 'lucide-react';
import { Theme } from '../types';

interface UpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
  isDownloading: boolean;
  theme: Theme;
}

export const UpdateModal: React.FC<UpdateModalProps> = ({
  isOpen,
  onClose,
  onUpdate,
  isDownloading,
  theme
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="w-full max-w-md rounded-lg shadow-2xl border"
           style={{ 
             backgroundColor: theme.colors.surface,
             borderColor: theme.colors.border
           }}>
        <div className="p-6 border-b flex items-center justify-between"
             style={{ borderColor: theme.colors.border }}>
          <div className="flex items-center space-x-2">
            <Download className="w-5 h-5" style={{ color: theme.colors.primary }} />
            <h2 className="text-lg font-semibold" style={{ color: theme.colors.text }}>
              Macsploit Update Available
            </h2>
          </div>
          {!isDownloading && (
            <button
              onClick={onClose}
              className="hover:opacity-80 transition-opacity"
              style={{ color: theme.colors.textSecondary }}
              aria-label="Close update modal"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        
        <div className="p-6">
          {isDownloading ? (
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <RefreshCw 
                  className="w-8 h-8 animate-spin" 
                  style={{ color: theme.colors.primary }} 
                />
              </div>
              <p className="text-sm mb-4" style={{ color: theme.colors.text }}>
                Downloading update...
              </p>
              <p className="text-xs" style={{ color: theme.colors.textSecondary }}>
                Please wait while the update is being downloaded and installed.
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm mb-6" style={{ color: theme.colors.text }}>
                A new version of Macsploit is available. Would you like to download and install it now?
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={onUpdate}
                  className="flex-1 py-2 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity"
                  style={{ 
                    backgroundColor: theme.colors.primary,
                    color: theme.colors.background
                  }}
                >
                  Update Now
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-2 px-4 rounded-lg font-medium border hover:opacity-80 transition-opacity"
                  style={{ 
                    borderColor: theme.colors.border,
                    color: theme.colors.text,
                    backgroundColor: 'transparent'
                  }}
                >
                  Later
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { X, Palette } from 'lucide-react';
import { Theme } from '../types';
import { themes } from '../themes';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: string;
  onThemeChange: (themeKey: string) => void;
  theme: Theme;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  currentTheme,
  onThemeChange,
  theme
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="w-full max-w-md rounded-lg shadow-2xl"
           style={{ backgroundColor: theme.colors.surface }}>
        <div className="p-6 border-b flex items-center justify-between"
             style={{ borderColor: theme.colors.border }}>
          <div className="flex items-center space-x-2">
            <Palette className="w-5 h-5" style={{ color: theme.colors.primary }} />
            <h2 className="text-lg font-semibold" style={{ color: theme.colors.text }}>
              Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="hover:opacity-80 transition-opacity"
            style={{ color: theme.colors.textSecondary }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-sm font-medium mb-3" style={{ color: theme.colors.text }}>
              Theme
            </h3>
            <div className="space-y-2">
              {Object.entries(themes).map(([key, themeOption]) => (
                <button
                  key={key}
                  onClick={() => onThemeChange(key)}
                  className={`w-full p-3 rounded-lg border-2 text-left transition-all hover:opacity-80 ${
                    currentTheme === key ? 'border-opacity-100' : 'border-opacity-20'
                  }`}
                  style={{
                    backgroundColor: themeOption.colors.background,
                    borderColor: themeOption.colors.primary,
                    color: themeOption.colors.text
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{themeOption.name}</span>
                    <div className="flex space-x-1">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: themeOption.colors.primary }}
                      />
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: themeOption.colors.secondary }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, Play, Settings, Download, X, RefreshCw } from 'lucide-react';
import * as monaco from 'monaco-editor';
import '../monaco-workers';
import { NotificationPanel } from './NotificationPanel';
import { SettingsPanel } from './SettingsPanel';
import { Notification } from '../types';
import { themes } from '../themes';

interface CodeEditorProps {
  onExecute?: (code: string) => void;
}

interface Theme {
  colors: {
    background: string;
    surface: string;
    border: string;
    primary: string;
    text: string;
    textSecondary: string;
  };
  monaco: any;
}

// Inline UpdateModal component for completeness
const UpdateModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
  isDownloading: boolean;
  theme: Theme;
}> = ({ isOpen, onClose, onUpdate, isDownloading, theme }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className="w-full max-w-md rounded-lg shadow-2xl border"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        }}
      >
        <div
          className="p-6 border-b flex items-center justify-between"
          style={{ borderColor: theme.colors.border }}
        >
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
                <RefreshCw className="w-8 h-8 animate-spin" style={{ color: theme.colors.primary }} />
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
                    color: theme.colors.background,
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
                    backgroundColor: 'transparent',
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

export const CodeEditor: React.FC<CodeEditorProps> = ({ onExecute }) => {
  const editorContainerRef = useRef<HTMLDivElement>(null);
  const editorInstanceRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  const [code, setCode] = useState('print("Hello, Quartex User!")');
  const [currentTheme, setCurrentTheme] = useState('orange-black');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      message: 'Welcome to Quartex Code Editor!',
      type: 'info',
      timestamp: new Date(),
      read: false,
    },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Update-related state
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const updateCheckInterval = useRef<NodeJS.Timeout | null>(null);

  const theme = themes[currentTheme];
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (editorContainerRef.current) {
      editorInstanceRef.current = monaco.editor.create(editorContainerRef.current, {
        value: code,
        language: 'lua',
        theme: 'quartex-theme',
        automaticLayout: true,
        fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
        fontSize: 14,
        lineHeight: 24,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        wordWrap: 'on',
        tabSize: 4,
        insertSpaces: true,
        renderLineHighlight: 'line',
        selectionHighlight: false,
        occurrencesHighlight: false,
        renderWhitespace: 'none',
        folding: true,
        lineNumbers: 'on',
        glyphMargin: false,
        lineDecorationsWidth: 0,
        lineNumbersMinChars: 3,
        scrollbar: {
          vertical: 'auto',
          horizontal: 'auto',
          verticalScrollbarSize: 8,
          horizontalScrollbarSize: 8,
        },
      });

      editorInstanceRef.current.onDidChangeModelContent(() => {
        setCode(editorInstanceRef.current!.getValue());
      });

      monaco.editor.defineTheme('quartex-theme', theme.monaco);
      monaco.editor.setTheme('quartex-theme');
    }

    return () => {
      editorInstanceRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (editorInstanceRef.current) {
      monaco.editor.defineTheme('quartex-theme', theme.monaco);
      monaco.editor.setTheme('quartex-theme');
    }
  }, [currentTheme, theme]);

  // Auto-update system: check for updates every 30s
  useEffect(() => {
    const checkForUpdates = async () => {
      try {
        const response = await fetch('http://localhost:9383/api/update');
        const data = await response.json();

        if (data.update === true) {
          setShowUpdateModal(true);
        }
      } catch (error) {
        console.log('Update check failed:', error);
      }
    };

    checkForUpdates();

    updateCheckInterval.current = setInterval(checkForUpdates, 30000);

    return () => {
      if (updateCheckInterval.current) clearInterval(updateCheckInterval.current);
    };
  }, []);

  const handleExecute = async () => {
    if (onExecute) onExecute(code);

    try {
      const response = await fetch('http://localhost:9383/api/execute', {
        method: 'POST',
        headers: {
          code,
        },
      });

      const responseText = await response.text();

      const newNotification: Notification = {
        id: Date.now().toString(),
        message: response.ok ? 'Code executed successfully' : `Error: ${responseText}`,
        type: response.ok ? 'success' : 'error',
        timestamp: new Date(),
        read: false,
      };

      setNotifications((prev) => [newNotification, ...prev]);
    } catch (error: any) {
      const newNotification: Notification = {
        id: Date.now().toString(),
        message: `Request failed: ${error.message}`,
        type: 'error',
        timestamp: new Date(),
        read: false,
      };
      setNotifications((prev) => [newNotification, ...prev]);
    }
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleThemeChange = (themeKey: string) => {
    setCurrentTheme(themeKey);
    setShowSettings(false);

    const newNotification: Notification = {
      id: Date.now().toString(),
      message: `Theme changed to ${themes[themeKey].name}`,
      type: 'info',
      timestamp: new Date(),
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  // Handle update download action
  const handleUpdateDownload = async () => {
    setIsDownloading(true);

    try {
      const response = await fetch('http://localhost:9383/api/update/download');
      const data = await response.json();

      if (data.status === 'update done') {
        setIsDownloading(false);
        setShowUpdateModal(false);

        const newNotification: Notification = {
          id: Date.now().toString(),
          message: 'Macsploit update completed successfully!',
          type: 'success',
          timestamp: new Date(),
          read: false,
        };
        setNotifications((prev) => [newNotification, ...prev]);

        // Restart update checking after update
        if (updateCheckInterval.current) {
          clearInterval(updateCheckInterval.current);
        }
        updateCheckInterval.current = setInterval(async () => {
          try {
            const response = await fetch('http://localhost:9383/api/update');
            const data = await response.json();

            if (data.update === true) {
              setShowUpdateModal(true);
            }
          } catch (error) {
            console.log('Update check failed:', error);
          }
        }, 30000);
      }
    } catch (error) {
      setIsDownloading(false);

      const newNotification: Notification = {
        id: Date.now().toString(),
        message: 'Update download failed. Please try again.',
        type: 'error',
        timestamp: new Date(),
        read: false,
      };
      setNotifications((prev) => [newNotification, ...prev]);
    }
  };

  return (
    <div
      className="h-screen w-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: theme.colors.background }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center justify-between border-b"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        }}
      >
        <div className="flex items-center space-x-3">
          <Menu className="w-4 h-4" style={{ color: theme.colors.text }} />
          <span className="font-medium text-sm" style={{ color: theme.colors.text }}>
            Quartex
          </span>
        </div>
        <div className="flex items-center space-x-3 relative">
          <button
            onClick={() => setShowSettings(true)}
            className="hover:opacity-80 transition-opacity"
            style={{ color: theme.colors.text }}
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative hover:opacity-80 transition-opacity"
            style={{ color: theme.colors.text }}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-3 h-3 text-xs rounded-full flex items-center justify-center text-white"
                style={{ backgroundColor: theme.colors.primary, fontSize: '8px' }}
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          <NotificationPanel
            notifications={notifications}
            isOpen={showNotifications}
            onClose={() => setShowNotifications(false)}
            onMarkAsRead={handleMarkAsRead}
            onClearAll={handleClearAll}
            theme={theme}
          />
        </div>
      </div>

      {/* Monaco Editor Container */}
      <div className="flex-1 overflow-hidden">
        <div ref={editorContainerRef} style={{ height: '100%' }} />
      </div>

      {/* Bottom Bar */}
      <div
        className="px-4 py-3 flex items-center justify-between border-t"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        }}
      >
        <button
          onClick={handleExecute}
          className="flex items-center space-x-2 text-sm font-medium hover:opacity-80 transition-opacity"
          style={{ color: theme.colors.text }}
        >
          <Play className="w-4 h-4" />
          <span>Execute</span>
        </button>
      </div>

      <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        currentTheme={currentTheme}
        onThemeChange={handleThemeChange}
        theme={theme}
      />

      <UpdateModal
        isOpen={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        onUpdate={handleUpdateDownload}
        isDownloading={isDownloading}
        theme={theme}
      />
    </div>
  );
};

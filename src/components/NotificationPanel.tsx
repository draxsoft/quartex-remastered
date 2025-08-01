import React from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { Notification } from '../types';
import { Theme } from '../types';

interface NotificationPanelProps {
  notifications: Notification[];
  isOpen: boolean;
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
  theme: Theme;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  notifications,
  isOpen,
  onClose,
  onMarkAsRead,
  onClearAll,
  theme
}) => {
  if (!isOpen) return null;

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Info className="w-4 h-4" style={{ color: theme.colors.primary }} />;
    }
  };

  return (
    <div className="absolute top-12 right-0 w-80 max-h-96 overflow-y-auto rounded-lg shadow-2xl border z-50"
         style={{ 
           backgroundColor: theme.colors.surface,
           borderColor: theme.colors.border
         }}>
      <div className="p-4 border-b flex items-center justify-between"
           style={{ borderColor: theme.colors.border }}>
        <h3 className="font-semibold" style={{ color: theme.colors.text }}>
          Notifications
        </h3>
        <div className="flex items-center space-x-2">
          {notifications.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-xs px-2 py-1 rounded hover:opacity-80 transition-opacity"
              style={{ 
                backgroundColor: theme.colors.primary,
                color: theme.colors.background
              }}
            >
              Clear All
            </button>
          )}
          <button
            onClick={onClose}
            className="hover:opacity-80 transition-opacity"
            style={{ color: theme.colors.textSecondary }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-4 text-center" style={{ color: theme.colors.textSecondary }}>
            No notifications
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 border-b cursor-pointer hover:opacity-80 transition-opacity ${
                !notification.read ? 'opacity-100' : 'opacity-60'
              }`}
              style={{ borderColor: theme.colors.border }}
              onClick={() => onMarkAsRead(notification.id)}
            >
              <div className="flex items-start space-x-3">
                {getIcon(notification.type)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm" style={{ color: theme.colors.text }}>
                    {notification.message}
                  </p>
                  <p className="text-xs mt-1" style={{ color: theme.colors.textSecondary }}>
                    {notification.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 rounded-full"
                       style={{ backgroundColor: theme.colors.primary }} />
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
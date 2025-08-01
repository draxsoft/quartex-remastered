export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    accent: string;
  };
  monaco: {
    base: 'vs-dark' | 'vs' | 'hc-black';
    inherit: boolean;
    rules: Array<{
      token: string;
      foreground: string;
      background?: string;
      fontStyle?: string;
    }>;
    colors: Record<string, string>;
  };
}
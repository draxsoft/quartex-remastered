import { Theme } from '../types';

export const themes: Record<string, Theme> = {
  'orange-black': {
    name: 'Orange & Black',
    colors: {
      primary: '#FF6B35',
      secondary: '#FF8C42',
      background: '#0A0A0A',
      surface: '#1A1A1A',
      text: '#FFFFFF',
      textSecondary: '#CCCCCC',
      border: '#333333',
      accent: '#FF6B35'
    },
    monaco: {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '888888', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'FF6B35', fontStyle: 'bold' },
        { token: 'string', foreground: 'FFB366' },
        { token: 'number', foreground: 'FF8C42' },
        { token: 'function', foreground: 'FFA366' },
        { token: 'variable', foreground: 'FFFFFF' },
        { token: 'type', foreground: 'FF6B35' }
      ],
      colors: {
        'editor.background': '#0A0A0A',
        'editor.foreground': '#FFFFFF',
        'editorLineNumber.foreground': '#666666',
        'editorLineNumber.activeForeground': '#FF6B35',
        'editor.selectionBackground': '#FF6B3540',
        'editor.lineHighlightBackground': '#1A1A1A',
        'editorCursor.foreground': '#FF6B35',
        'editor.findMatchBackground': '#FF6B3560',
        'editor.findMatchHighlightBackground': '#FF6B3530'
      }
    }
  },
  'black-purple': {
    name: 'Black & Purple',
    colors: {
      primary: '#8B5CF6',
      secondary: '#A78BFA',
      background: '#000000',
      surface: '#111111',
      text: '#FFFFFF',
      textSecondary: '#CCCCCC',
      border: '#333333',
      accent: '#8B5CF6'
    },
    monaco: {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '888888', fontStyle: 'italic' },
        { token: 'keyword', foreground: '8B5CF6', fontStyle: 'bold' },
        { token: 'string', foreground: 'C4B5FD' },
        { token: 'number', foreground: 'A78BFA' },
        { token: 'function', foreground: 'DDD6FE' },
        { token: 'variable', foreground: 'FFFFFF' },
        { token: 'type', foreground: '8B5CF6' }
      ],
      colors: {
        'editor.background': '#000000',
        'editor.foreground': '#FFFFFF',
        'editorLineNumber.foreground': '#666666',
        'editorLineNumber.activeForeground': '#8B5CF6',
        'editor.selectionBackground': '#8B5CF640',
        'editor.lineHighlightBackground': '#111111',
        'editorCursor.foreground': '#8B5CF6',
        'editor.findMatchBackground': '#8B5CF660',
        'editor.findMatchHighlightBackground': '#8B5CF630'
      }
    }
  },
  'white-cyan': {
    name: 'White & Cyan',
    colors: {
      primary: '#06B6D4',
      secondary: '#67E8F9',
      background: '#FFFFFF',
      surface: '#F8FAFC',
      text: '#0F172A',
      textSecondary: '#475569',
      border: '#E2E8F0',
      accent: '#06B6D4'
    },
    monaco: {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '64748B', fontStyle: 'italic' },
        { token: 'keyword', foreground: '06B6D4', fontStyle: 'bold' },
        { token: 'string', foreground: '0891B2' },
        { token: 'number', foreground: '0E7490' },
        { token: 'function', foreground: '155E75' },
        { token: 'variable', foreground: '0F172A' },
        { token: 'type', foreground: '06B6D4' }
      ],
      colors: {
        'editor.background': '#FFFFFF',
        'editor.foreground': '#0F172A',
        'editorLineNumber.foreground': '#94A3B8',
        'editorLineNumber.activeForeground': '#06B6D4',
        'editor.selectionBackground': '#06B6D440',
        'editor.lineHighlightBackground': '#F8FAFC',
        'editorCursor.foreground': '#06B6D4',
        'editor.findMatchBackground': '#06B6D460',
        'editor.findMatchHighlightBackground': '#06B6D430'
      }
    }
  }
};
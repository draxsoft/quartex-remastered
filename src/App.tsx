import React from 'react';
import { CodeEditor } from './components/CodeEditor';

function App() {
  const handleExecute = (code: string) => {
    console.log('Executing code:', code);
  };

  return <CodeEditor onExecute={handleExecute} />;
}

export default App;
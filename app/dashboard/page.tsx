// src/app/dashboard/page.tsx
'use client';

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Save, Share2 } from 'lucide-react';

export default function Dashboard() {
  // A simple starting template for your resume
  const defaultLatex = `\\documentclass{article}\n\\begin{document}\n\nHello, this is my dynamic resume.\n\n\\end{document}`;
  
  const [latexCode, setLatexCode] = useState(defaultLatex);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Resume Builder</h1>
          <p className="text-sm text-gray-500">Editing: Frontend Developer Role</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-md hover:bg-gray-800 transition-colors">
            <Save size={16} />
            Save Changes
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 transition-colors">
            <Share2 size={16} />
            Get Live Link
          </button>
        </div>
      </header>

      {/* Split Pane Area */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Pane: Monaco Editor */}
        <div className="w-1/2 h-full border-r border-gray-300">
          <Editor
            height="100%"
            defaultLanguage="latex"
            theme="vs-dark"
            value={latexCode}
            onChange={(value) => setLatexCode(value || '')}
            options={{
              minimap: { enabled: false },
              wordWrap: 'on',
              fontSize: 15,
              padding: { top: 16 }
            }}
          />
        </div>

        {/* Right Pane: Live Preview Area */}
        <div className="w-1/2 h-full bg-gray-200 p-8 overflow-y-auto flex justify-center">
          {/* This white box represents the A4 Paper */}
          <div className="w-full max-w-2xl bg-white shadow-xl rounded-sm min-h-[842px] p-8">
             <h2 className="text-gray-400 text-sm font-bold mb-4 border-b pb-2 uppercase tracking-wider">
               Raw LaTeX Output (Preview Coming Soon)
             </h2>
             <pre className="text-gray-800 text-sm font-mono whitespace-pre-wrap">
               {latexCode}
             </pre>
          </div>
        </div>
        
      </div>
    </div>
  );
}
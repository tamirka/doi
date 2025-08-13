
import React, { useState, useCallback } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';

interface FinalPromptProps {
  prompt: string;
}

const FinalPrompt: React.FC<FinalPromptProps> = ({ prompt }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [prompt]);

  return (
    <div className="bg-gray-900 border border-blue-500/50 p-4 rounded-lg shadow-inner">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-semibold text-blue-400 tracking-wider uppercase">Final Prompt / Script</h3>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition"
        >
          <ClipboardIcon />
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <p className="text-gray-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">{prompt}</p>
    </div>
  );
};

export default FinalPrompt;

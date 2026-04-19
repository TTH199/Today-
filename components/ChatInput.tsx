
import React, { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  return (
    <div className="p-4 bg-neutral-900/50 backdrop-blur-md border-t border-neutral-800">
      <div className="max-w-4xl mx-auto flex items-end gap-3">
        <div className="relative flex-1 bg-neutral-950 rounded-xl border border-neutral-800 overflow-hidden focus-within:border-neutral-600 transition-all">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tiểu Hạ đang nghĩ gì?..."
            disabled={disabled}
            className="w-full bg-transparent px-4 py-3 text-sm text-neutral-200 focus:outline-none resize-none max-h-32 scrollbar-hide"
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={!input.trim() || disabled}
          className={`p-3 rounded-xl transition-all duration-300 ${
            !input.trim() || disabled 
              ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed' 
              : 'bg-red-900/40 text-red-400 hover:bg-red-800/60 border border-red-900/50'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ChatInput;

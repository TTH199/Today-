
import React from 'react';
import { Message, Role } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isLucas = message.role === Role.MODEL;

  // Function to style internal monologue within brackets
  const renderText = (text: string) => {
    if (!isLucas) return text;
    
    const parts = text.split(/(\[.*?\])/g);
    return parts.map((part, index) => {
      if (part.startsWith('[') && part.endsWith(']')) {
        return (
          <span key={index} className="italic text-neutral-500 text-[13px] block mt-2 leading-tight border-l-2 border-red-900/30 pl-3">
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className={`flex w-full mb-6 ${isLucas ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[85%] md:max-w-[70%] px-5 py-3 rounded-2xl shadow-lg border transition-all duration-300 ${
        isLucas 
          ? 'bg-neutral-900 border-neutral-800 text-neutral-200 rounded-tl-none' 
          : 'bg-zinc-800 border-zinc-700 text-neutral-100 rounded-tr-none'
      }`}>
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-[10px] font-bold uppercase tracking-widest ${isLucas ? 'text-red-500' : 'text-blue-400'}`}>
            {isLucas ? 'Gia Lạc' : 'Tiểu Hạ'}
          </span>
          <span className="text-[10px] text-neutral-500 jetbrains">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <div className="text-sm leading-relaxed whitespace-pre-wrap">
          {renderText(message.text)}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

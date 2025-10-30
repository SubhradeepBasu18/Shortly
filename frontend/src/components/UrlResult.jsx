import React, { useState } from 'react';

const UrlResult = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('https://shrt.ly/xyz123');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 bg-card-dark/80 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4 min-h-16 justify-between shadow-lg">
      <p className="text-gray-300 text-base font-normal leading-normal flex-1 truncate text-center md:text-left w-full">
        https://very-long-link-to-be-shortened-for-this-example.com/page/123
      </p>
      
      <div className="w-full md:w-auto h-px bg-white/10 md:hidden"></div>
      
      <div className="flex items-center gap-4 w-full md:w-auto">
        <a 
          className="text-primary text-base font-medium leading-normal flex-1 truncate text-center md:text-left hover:underline" 
          href="#"
        >
          https://shrt.ly/xyz123
        </a>
        
        <div className="shrink-0">
          <button 
            onClick={handleCopy}
            className="flex min-w-[90px] items-center justify-center gap-2 rounded-lg h-9 px-4 bg-primary/20 hover:bg-primary/40 text-primary text-sm font-medium leading-normal w-full transition-colors"
          >
            <span className="material-symbols-outlined text-base">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span className="truncate">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default UrlResult;
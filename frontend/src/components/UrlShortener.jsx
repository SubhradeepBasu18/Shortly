import React, { useState } from 'react';

const UrlShortener = () => {
  const [url, setUrl] = useState('');

  const handleShorten = () => {
    // URL shortening logic will go here
    console.log('Shortening URL:', url);
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-12 px-4">
      <div className="relative">
        <div className="absolute -inset-0.5 bg-linear-to-r from-primary/50 to-purple-600/50 rounded-full blur-lg opacity-75 animate-gradient-bg" 
             style={{ backgroundSize: '200% 200%' }}></div>
        <div className="relative flex items-center w-full h-16 bg-card-dark rounded-full shadow-2xl shadow-primary/20 border border-white/10 px-2 glow">
          <input 
            className="form-input flex-1 bg-transparent border-0 text-white focus:outline-0 focus:ring-0 h-full placeholder:text-gray-500 px-6 text-base "
            placeholder="Enter your long URL here to shorten it..."
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button 
            onClick={handleShorten}
            className="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary hover:bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 ease-in-out active:scale-95 "
          >
            <span className="truncate">Shorten</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default UrlShortener;

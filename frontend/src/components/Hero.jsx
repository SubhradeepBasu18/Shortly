import React from 'react';

const Hero = () => {
  return (
    <div className="relative py-20 sm:py-32 flex flex-col items-center justify-center">
      <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(19,19,236,0.15)_0,rgba(19,19,236,0)_50%)] -z-10"></div>
      
      <div className="flex flex-col gap-4 text-center items-center max-w-2xl mx-auto px-4">
        <h1 className="text-white text-5xl font-black leading-tight tracking-[-0.033em] md:text-7xl">
          Shorten. Share. Shine.
        </h1>
        <h2 className="text-gray-400 text-lg font-normal leading-normal md:text-xl">
          Your links, but shorter and smarter. Create clean, memorable links and track their performance with our advanced analytics.
        </h2>
      </div>
    </div>
  );
};

export default Hero;
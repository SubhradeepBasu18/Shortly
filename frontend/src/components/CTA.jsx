import React from 'react';

const CTA = () => {
  return (
    <div 
      className="my-16 sm:my-24 py-16 bg-cover bg-center rounded-2xl relative overflow-hidden mx-4"
      style={{
        backgroundImage: `linear-gradient(rgba(19, 19, 236, 0.8) 0%, rgba(16, 16, 34, 0.9) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBcaPkxN-qTBycW-wmZDbHfryNS-qZgwBpWLoEJ9sHh0GZQXRT5WgE6sjUVYbA1x9fqpQLLmHYRgtphfkF-Q5c5uteChjH_jUHOSNtxg-JO5nhi6O75nTSh7BN3PiQOoi5Hoit9CCVFdxR0ScXcYDp2HIoRXbkR9CW2pvdqjysD9ElBvrEn5Igz127sqYBtCu7PWHC0S_tfsCQqaQRxLPIS7kPW4bNllqMQKnRK0OGVq9HhUVa4gqjVq3DPdyNAAcOUhvRGdZWAN4I")`
      }}
    >
      <div className="flex flex-col items-center justify-center gap-6 text-center px-4 z-10 relative">
        <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight tracking-tight">
          Boost your links today
        </h2>
        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 bg-white hover:bg-gray-200 text-primary text-base font-bold leading-normal tracking-[0.015em] transition-colors">
          <span className="truncate">Get Started</span>
        </button>
      </div>
    </div>
  );
};

export default CTA;
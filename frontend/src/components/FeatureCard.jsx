import React from 'react';

const FeatureCard = ({ icon, title, description, fullWidth = false }) => {
  return (
    <div className={`relative flex flex-col gap-4 rounded-xl border border-white/10 bg-card-dark p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 ${
      fullWidth ? 'md:col-span-2 lg:col-span-1' : ''
    }`}>
      <div className="flex items-center justify-center size-12 rounded-lg bg-primary/10 border border-primary/20 text-primary">
        <span className="material-symbols-outlined text-3xl">{icon}</span>
      </div>
      
      <div className="flex flex-col gap-1 pt-2">
        <h2 className="text-white text-xl font-bold leading-tight">{title}</h2>
        <p className="text-gray-400 text-sm font-normal leading-normal">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
import React from 'react';
import FeatureCard from './FeatureCard';

const Features = () => {
  const features = [
    {
      icon: 'bar_chart_4_bars',
      title: 'Brand Recognition',
      description: 'Boost your brand recognition with each click. Generic links don\'t mean a thing, brand your links to increase trust and click-through rates.'
    },
    {
      icon: 'query_stats',
      title: 'Detailed Records',
      description: 'Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.'
    },
    {
      icon: 'tune',
      title: 'Fully Customizable',
      description: 'Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.',
      fullWidth: true
    }
  ];

  return (
    <>
      <h2 className="text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-24 text-center">
        Advanced Statistics & Link Management
      </h2>
      
      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            fullWidth={feature.fullWidth}
          />
        ))}
      </div>
    </>
  );
};

export default Features;
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UrlShortener from './components/UrlShortener';
import UrlResult from './components/UrlResult';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-900 font-display text-gray-200">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute h-full w-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(19,19,236,0.3),rgba(255,255,255,0))]"></div>
        </div>
        
        <div className="layout-container flex h-full grow flex-col z-10">
          <Header />
          <main className="flex flex-col flex-1">
            <Hero />
            <div className="flex flex-col gap-4 px-4 sm:px-8 mt-8">
              <UrlShortener />
              <UrlResult />
            </div>
            <Features />
            <CTA />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-card-dark rounded-t-2xl text-white mt-auto">
      <div className="max-w-6xl mx-auto py-16 px-4 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-3xl text-primary">hub</span>
              <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Shortly</h2>
            </div>
            <p className="text-gray-400 text-sm">The simplest way to shorten, manage, and track your links.</p>
          </div>
          
          <div className="flex flex-col gap-3">
            <h3 className="font-bold mb-2 text-white/90">Features</h3>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">Link Shortening</a>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">Branded Links</a>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">Analytics</a>
          </div>
          
          <div className="flex flex-col gap-3">
            <h3 className="font-bold mb-2 text-white/90">Resources</h3>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">Blog</a>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">Developers</a>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">Support</a>
          </div>
          
          <div className="flex flex-col gap-3">
            <h3 className="font-bold mb-2 text-white/90">Company</h3>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">About</a>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">Our Team</a>
            <a className="text-gray-400 hover:text-primary text-sm" href="#">Contact</a>
          </div>
          
          <div className="flex gap-4 md:col-span-1 md:justify-self-end">
            <a className="text-gray-400 hover:text-primary" href="#">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 2.9,4.79C2.53,5.42 2.33,6.16 2.33,6.94C2.33,8.43 3.11,9.75 4.26,10.54C3.54,10.52 2.87,10.31 2.3,10V10.03C2.3,12.11 3.81,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z"></path>
              </svg>
            </a>
            <a className="text-gray-400 hover:text-primary" href="#">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.04C6.5 2.04 2 6.53 2 12s4.5 9.96 10 9.96c5.5 0 10-4.46 10-9.96S17.5 2.04 12 2.04zM8.5 16.5H6.4V11h2.1v5.5zm-1.05-6.6c-.7 0-1.2-.5-1.2-1.2s.5-1.2 1.2-1.2c.7 0 1.2.5 1.2 1.2s-.5 1.2-1.2 1.2zM18 16.5h-2.1v-3.1c0-.7-.01-1.7-1.07-1.7s-1.24.8-1.24 1.6v3.2H11V11h2v.9c.3-.5.9-1.1 1.9-1.1 2 0 2.4 1.3 2.4 3.1v3.6z"></path>
              </svg>
            </a>
            <a className="text-gray-400 hover:text-primary" href="#">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.62 14.25c-.21.12-.47.18-.72.18-.42 0-.82-.2-1.1-.55L12 13.43l-1.8 2.45c-.28.35-.68.55-1.1.55-.25 0-.51-.06-.72-.18-.55-.32-.88-.9-.88-1.52v-5.1c0-.65.53-1.18 1.18-1.18h4.24c.65 0 1.18.53 1.18 1.18v5.1c0 .62-.33 1.2-.88 1.52z"></path>
              </svg>
            </a>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-between items-center mt-10 pt-6 border-t border-white/10">
          <p className="text-gray-500 text-sm">© 2024 Shortly. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
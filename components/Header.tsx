import React from 'react';
import { SOCIAL_LINKS } from '../constants';

export const Header: React.FC = () => {
  return (
    <header className="flex flex-col items-center py-10 px-4 w-full max-w-2xl mx-auto text-center animate-fade-in">
      {/* Profile Image with Blue Circle Background */}
      <div className="relative mb-6">
        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#00aaff] flex items-center justify-center p-1 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <img 
              src="https://picsum.photos/id/64/400/400" 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover border-[5px] border-[#00aaff]"
            />
        </div>
      </div>

      {/* Main Title */}
      <h1 className="text-5xl sm:text-6xl font-display font-bold text-white mb-6 tracking-wide drop-shadow-lg">
        Justice Buys
      </h1>

      {/* Social Links */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {SOCIAL_LINKS.map((link, index) => (
          <a
            key={index}
            href={link.url}
            aria-label={link.label}
            className="w-12 h-12 bg-gray-600/50 hover:bg-gray-500 rounded-2xl flex items-center justify-center text-gray-200 transition-all hover:-translate-y-1 hover:shadow-lg backdrop-blur-md"
          >
            {link.icon}
          </a>
        ))}
      </div>

      {/* Subtitle */}
      <p className="text-xl font-display text-white mb-2 font-medium tracking-wide">
        Product Reviews 😎🔥
      </p>

      {/* Email */}
      <a 
        href="mailto:justicebuys@undercurrent.net" 
        className="text-white font-display text-lg mb-4 hover:text-[#00aaff] transition-colors"
      >
        justicebuys@undercurrent.net
      </a>

      {/* Disclaimer */}
      <p className="text-gray-400 text-sm font-display flex items-center gap-2 opacity-70">
        As an affiliate, I earn from qualifying purchases <span className="text-xl">🙌</span>
      </p>
    </header>
  );
};
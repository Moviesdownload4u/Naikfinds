import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-md mx-auto py-12 px-4 flex flex-col items-center gap-10">
      
      {/* Navigation Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="bg-white text-black px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-200 active:scale-95 transition-all flex items-center gap-2 shadow-xl hover:shadow-2xl"
      >
        Next <span className="text-2xl font-light">›</span>
      </button>

      {/* Profile/About Section Small */}
      <div className="flex flex-col items-center gap-6 mt-4">
        <div className="w-24 h-24 rounded-3xl bg-[#00aaff] p-1 overflow-hidden shadow-lg rotate-3 hover:rotate-0 transition-transform duration-300">
             <img 
              src="https://picsum.photos/id/64/200/200" 
              alt="Small Profile" 
              className="w-full h-full object-cover rounded-2xl"
            />
        </div>

        <h3 className="text-xl font-bold uppercase tracking-widest text-white">About</h3>
        
        <a href="#" className="font-display text-xl text-gray-300 hover:text-white transition-colors underline decoration-gray-600 hover:decoration-white underline-offset-4">
          Privacy policy
        </a>
      </div>

      <div className="w-full h-px bg-gray-800/50 my-2" />

      <p className="text-xs text-gray-500 text-center font-bold tracking-widest uppercase">
        Copyright © 2023 Donnie Technologies LLC
      </p>
    </footer>
  );
};
import React from 'react';

const GemIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 text-cyan-400"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
    <path d="M12 22L2 9" />
    <path d="M12 22l10-13" />
    <path d="M2 9h20" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/60 backdrop-blur-md border-b border-gray-700/50 p-4 sticky top-0 z-20">
      <div className="container mx-auto flex items-center justify-center sm:justify-start">
        <div className="drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]">
          <GemIcon />
        </div>
        <h1 className="text-xl md:text-2xl font-bold ml-3 tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Kenya Mineral Predictor <span className="text-cyan-400 drop-shadow-[0_0_5px_rgba(56,189,248,0.8)]">AI</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
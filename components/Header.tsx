
import React from 'react';

const Header = (): React.ReactNode => {
  return (
    <header className="text-center py-16 md:py-24">
      <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-blue-500 mb-4">
        Turn Your Audio into Animation Concepts
      </h1>
      <p className="max-w-3xl mx-auto text-gray-400 text-lg md:text-xl mb-8">
        Generate professional, cinematic prompts for sound-reactive videos in seconds. Go from a simple idea to a detailed creative brief for motion designers or AI video tools.
      </p>
      <a
        href="#tool"
        className="inline-block bg-gradient-to-r from-fuchsia-600 to-blue-600 hover:from-fuchsia-500 hover:to-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg text-lg transform transition-all duration-300 ease-in-out hover:scale-105"
        aria-label="Scroll to the creator tool"
      >
        Start Creating Now
      </a>
    </header>
  );
};

export default Header;

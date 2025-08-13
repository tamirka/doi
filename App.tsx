
import React from 'react';
import Header from './components/Header';
import SoundwaveCreator from './components/SoundwaveCreator';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Footer from './components/Footer';

function App(): React.ReactNode {
  return (
    <div className="bg-gray-900 min-h-screen text-gray-200">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute top-0 left-0 -z-10 h-64 w-64 bg-fuchsia-500/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 -z-10 h-80 w-80 bg-blue-500/20 rounded-full blur-3xl opacity-50"></div>
        
        <div className="container mx-auto px-4">
            <Header />
            <main>
                <HowItWorks />
                <Features />

                <section id="tool" className="py-16 md:py-24">
                    <div className="max-w-xl mx-auto text-center mb-12">
                         <h2 className="text-3xl md:text-4xl font-black text-gray-100 mb-4">Director's Console</h2>
                         <p className="text-lg text-gray-400">Ready to start? Fill out the form and let the AI director work its magic.</p>
                    </div>
                    <SoundwaveCreator />
                </section>
            </main>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;

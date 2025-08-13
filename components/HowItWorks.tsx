
import React from 'react';

const Step = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gray-800 border border-gray-700">
            {icon}
        </div>
        <h3 className="mb-2 text-xl font-bold text-gray-100">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </div>
);

const Step1Icon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-fuchsia-400" aria-hidden="true">
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
        <path d="m15 5 4 4"/>
    </svg>
);

const Step2Icon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-fuchsia-400" aria-hidden="true">
        <path d="M12 3L9.5 8.5L4 11L9.5 13.5L12 19L14.5 13.5L20 11L14.5 8.5L12 3Z"/>
        <path d="M5 3L6 5"/><path d="M19 13L18 15"/><path d="M21 21L20 19"/><path d="M3 21L4 19"/>
    </svg>
);

const Step3Icon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-fuchsia-400" aria-hidden="true">
        <path d="m16 13 5.223 3.482a.5.5 0 0 1 0 .836L16 20.818V13Z"/><path d="M2 12h12"/>
        <path d="M7 2v4"/><path d="M12 2v4"/><rect width="20" height="16" x="2" y="6" rx="2"/>
    </svg>
);


const HowItWorks = (): React.ReactNode => {
    return (
        <section className="py-16 md:py-24">
            <div className="max-w-xl mx-auto text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-black text-gray-100 mb-4">How It Works</h2>
                <p className="text-lg text-gray-400">From idea to detailed script in three simple steps.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 md:gap-12 text-center relative">
                 <div className="hidden md:block absolute top-8 left-0 right-0 mx-auto w-2/3 h-px bg-gray-700/50 -z-10"></div>
                <Step 
                    icon={<Step1Icon />}
                    title="1. Define Your Vision"
                    description="Fill out a simple form to describe your audio, desired vibe, and core elements."
                />
                <Step 
                    icon={<Step2Icon />}
                    title="2. Generate Direction"
                    description="Our AI creative director analyzes your input and suggests a visual style, color palette, and camera work."
                />
                <Step 
                    icon={<Step3Icon />}
                    title="3. Use Your Script"
                    description="Get a detailed, professional prompt ready to use in AI video tools or as a brief for a motion designer."
                />
            </div>
        </section>
    );
};

export default HowItWorks;

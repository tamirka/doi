
import React from 'react';

const FeatureItem = ({ children }: { children: React.ReactNode }) => (
    <li className="flex items-start">
        <svg className="flex-shrink-0 h-6 w-6 text-blue-400 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
        <span className="text-gray-300">{children}</span>
    </li>
);


const Features = (): React.ReactNode => {
    return (
        <section className="py-16 md:py-24 bg-gray-900/50 rounded-2xl border border-gray-700/50">
            <div className="max-w-4xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-black text-gray-100 mb-4">A Director in Your Pocket</h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">Get more than just a prompt. Our AI provides a comprehensive creative brief to guide your project.</p>
                </div>
                <ul className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                    <FeatureItem>AI-powered creativity to overcome creative blocks.</FeatureItem>
                    <FeatureItem>Prompts written in rich, cinematic language for high-end results.</FeatureItem>
                    <FeatureItem>Tailored framing and composition for YouTube, TikTok, and more.</FeatureItem>
                    <FeatureItem>Cohesive visual style and color palette recommendations.</FeatureItem>
                    <FeatureItem>Perfect for motion designers, agencies, and AI artists.</FeatureItem>
                    <FeatureItem>Defines backgrounds, elements, and moods precisely.</FeatureItem>
                </ul>
            </div>
        </section>
    );
};

export default Features;

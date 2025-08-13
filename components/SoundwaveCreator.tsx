
import React, { useState, useCallback } from 'react';
import type { FormData, GeminiResponse } from '../types';
import { generateAnimationPrompt } from '../services/geminiService';
import PromptForm from './PromptForm';
import Loader from './Loader';
import ResultCard from './ResultCard';
import FinalPrompt from './FinalPrompt';

const SoundwaveCreator = (): React.ReactNode => {
  const [formData, setFormData] = useState<FormData>({
    audioType: 'Voiceover / Podcast',
    vibe: 'Clean & Minimal',
    elements: 'My company logo',
    background: 'Static Color/Gradient',
    platform: 'YouTube (16:9)',
  });
  const [result, setResult] = useState<GeminiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await generateAnimationPrompt(formData);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? `Failed to generate prompt: ${err.message}.` : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      <PromptForm
        formData={formData}
        onFormChange={handleFormChange}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
      <div className="bg-gray-900/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-gray-700/50 shadow-2xl shadow-black/20">
        <h2 className="text-2xl font-bold mb-4 text-gray-100">AI-Generated Direction</h2>
        {isLoading && <Loader />}
        {error && <p className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</p>}
        {result && (
          <div className="space-y-6 animate-fade-in">
            <ResultCard title="Suggested Visual Style" content={result.suggestedStyle.name} description={result.suggestedStyle.reason} />
            <ResultCard title="Suggested Color Palette" content={result.suggestedPalette} />
            <ResultCard title="Suggested Framing & Camera" content={result.suggestedFraming} />
            <FinalPrompt prompt={result.finalPrompt} />
          </div>
        )}
        {!isLoading && !error && !result && (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
            <p className="text-lg">Your creative brief will appear here.</p>
            <p>Fill out the form and let the AI director work its magic.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SoundwaveCreator;

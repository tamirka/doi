
import React from 'react';
import type { FormData } from '../types';
import { AUDIO_TYPES, VIBES, BACKGROUND_TYPES, PLATFORMS } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';

interface PromptFormProps {
  formData: FormData;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const Label: React.FC<{ htmlFor: string; children: React.ReactNode }> = ({ htmlFor, children }) => (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-300 mb-2">
        {children}
    </label>
);

const Select: React.FC<{ id: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: string[] }> = ({ id, name, value, onChange, options }) => (
    <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full bg-gray-800/80 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition"
    >
        {options.map(option => (
            <option key={option} value={option}>{option}</option>
        ))}
    </select>
);

const Input: React.FC<{ id: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string }> = ({ id, name, value, onChange, placeholder }) => (
    <input
        type="text"
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-gray-800/80 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition"
    />
);


const PromptForm: React.FC<PromptFormProps> = ({ formData, onFormChange, onSubmit, isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <Label htmlFor="audioType">Type of Audio</Label>
        <Select id="audioType" name="audioType" value={formData.audioType} onChange={onFormChange} options={AUDIO_TYPES} />
      </div>

      <div>
        <Label htmlFor="vibe">Desired Vibe / Mood</Label>
        <Select id="vibe" name="vibe" value={formData.vibe} onChange={onFormChange} options={VIBES} />
      </div>
      
      <div>
        <Label htmlFor="elements">Text or Logo to Include</Label>
        <Input id="elements" name="elements" value={formData.elements} onChange={onFormChange} placeholder="e.g., 'My Podcast Title', 'ACME Corp logo'" />
      </div>

      <div>
        <Label htmlFor="background">Scene Background</Label>
        <Select id="background" name="background" value={formData.background} onChange={onFormChange} options={BACKGROUND_TYPES} />
      </div>

      <div>
        <Label htmlFor="platform">Target Platform (for framing)</Label>
        <Select id="platform" name="platform" value={formData.platform} onChange={onFormChange} options={PLATFORMS} />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-fuchsia-600 to-blue-600 hover:from-fuchsia-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform transition-all duration-300 ease-in-out hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
      >
        {isLoading ? (
          'Directing...'
        ) : (
          <>
            <SparklesIcon />
            Generate Direction
          </>
        )}
      </button>
    </form>
  );
};

export default PromptForm;

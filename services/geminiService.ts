
import type { FormData, GeminiResponse } from '../types';

/**
 * Mocks a Gemini API call to return sample data, making the app deployable
 * without needing a live API key. It simulates a network delay to mimic a real API call.
 * The response is dynamically updated with some of the user's form data to feel interactive.
 */
export const generateAnimationPrompt = async (formData: FormData): Promise<GeminiResponse> => {
    console.log("Mocking API call with form data:", formData);

    const mockResponse: GeminiResponse = {
        suggestedStyle: {
            name: "Kinetic Typography Fusion",
            reason: `This style blends the clean text of kinetic typography with organic, fluid wave elements, perfectly matching a '${formData.vibe}' vibe with a '${formData.audioType}' audio type.`
        },
        suggestedPalette: "A modern, high-contrast palette. Dominant charcoal gray (#1A1A1A), energetic fuchsia (#E440A5) for the primary waveform, and crisp white (#FFFFFF) for text. A subtle electric blue (#00FFFF) accent for highlights.",
        suggestedFraming: `For ${formData.platform}, a stable, centered medium shot. The primary waveform and text occupy the central third of the screen. Use slow, subtle dolly zooms to maintain engagement.`,
        finalPrompt: `A cinematic, 4K animation for ${formData.platform}.
Scene: A minimal, infinite space with a ${formData.background.toLowerCase()} background.
Core Element: A central, elegant waveform visualizer rendered in a vibrant fuchsia (#E440A5). The wave pulses and dances in perfect sync with the cadence of the voiceover. It should feel organic, like liquid light.
Typography: The text "${formData.elements}" appears in a clean, sans-serif font. The text is crisp white (#FFFFFF) and animates on screen with a gentle fade, timed to key phrases.
Lighting & Effects: A soft, ambient glow emanates from the waveform. On audio peaks, add a subtle, electric blue (#00FFFF) lens flare and gentle motion blur for impact. The overall mood is professional, polished, and futuristic, matching the '${formData.vibe}' vibe.`
    };

    // Return a promise that resolves after a short delay to simulate a network request.
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockResponse);
        }, 1500);
    });
};

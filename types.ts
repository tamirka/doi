
export interface FormData {
  audioType: string;
  vibe: string;
  elements: string;
  background: string;
  platform: string;
}

export interface GeminiResponse {
  suggestedStyle: {
    name: string;
    reason: string;
  };
  suggestedPalette: string;
  suggestedFraming: string;
  finalPrompt: string;
}

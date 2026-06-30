import { GoogleGenerativeAI } from '@google/generative-ai';
import { BriefResponse } from '../types/brief';
import { generateBriefPrompt } from '../utils/prompt';

/**
 * Service to interact with the Google Gemini API.
 */
export async function fetchBriefFromGemini(topic: string): Promise<BriefResponse> {
  // Read key from environment variable
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error('API key missing. Please add VITE_GEMINI_API_KEY to your .env file.');
  }

  // Initialize the SDK using the official @google/generative-ai package
  const genAI = new GoogleGenerativeAI(apiKey);

  const prompt = generateBriefPrompt(topic);

  // Call the gemini-2.5-flash model for fast structured text summaries
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    generationConfig: {
      // Force JSON response mimetype for absolute reliability
      responseMimeType: 'application/json',
      temperature: 0.2, // low temperature for precise formatting
    }
  });

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  if (!text) {
    throw new Error('Received an empty response from Gemini.');
  }

  // Clean the response text just in case markdown fences are returned
  let cleanText = text.trim();
  if (cleanText.startsWith('```')) {
    cleanText = cleanText.replace(/^```(?:json)?\s*/i, '');
    cleanText = cleanText.replace(/\s*```$/, '');
    cleanText = cleanText.trim();
  }

  try {
    const parsed: BriefResponse = JSON.parse(cleanText);

    // Validate that the JSON contains the required properties
    if (!parsed.title || !Array.isArray(parsed.keyPoints) || !parsed.insight || !parsed.actionStep) {
      throw new Error('JSON is missing required brief fields.');
    }

    // Double check key points size
    if (parsed.keyPoints.length !== 3) {
      // Ensure exactly 3 key points if the model returned more or less
      parsed.keyPoints = parsed.keyPoints.slice(0, 3);
      while (parsed.keyPoints.length < 3) {
        parsed.keyPoints.push('Additional insight placeholder.');
      }
    }

    return parsed;
  } catch (error) {
    console.error('Failed to parse or validate brief JSON response:', cleanText, error);
    throw new Error('The AI generated a response that could not be parsed into a structured brief. Please try again.');
  }
}

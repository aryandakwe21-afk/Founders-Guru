import { GoogleGenAI, GenerateContentResponse, Type, Chat, GenerateContentParameters } from '@google/genai';
import { GroundingLink, PitchDeckSection, BusinessPlanSection } from '../types';

const getGenAI = () => {
  if (!process.env.API_KEY) {
    throw new Error('API_KEY environment variable is not set.');
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// --- Idea Generator ---
export const generateIdea = async (prompt: string): Promise<string> => {
  try {
    const ai = getGenAI();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Basic text tasks
      contents: {
        parts: [{
          text: `As an experienced startup mentor focusing on the Indian market, generate innovative business ideas relevant to the Indian region based on the following concept or industry. Present the output in a markdown-formatted, clear, and actionable manner, systematically organized with clear headings, bullet points, and bolded key takeaways. Include potential target audiences, unique selling propositions (USPs), and potential monetization strategies.\n\nConcept/Industry: ${prompt}`
        }]
      },
      config: {
        temperature: 0.8,
        topP: 0.95,
        topK: 64,
        maxOutputTokens: 1024,
      }
    });
    return response.text || 'No idea could be generated at this time.';
  } catch (error) {
    console.error('Error generating idea:', error);
    throw new Error(`Failed to generate idea: ${(error as Error).message}`);
  }
};

// --- Market Research Assistant ---
export const marketResearch = async (query: string): Promise<{ text: string; links: GroundingLink[] }> => {
  try {
    const ai = getGenAI();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Uses search grounding
      contents: {
        parts: [{
          text: `Perform comprehensive market research on the following topic, specifically for the Indian market. Systematically structure the output with clear headings, bullet points, and bolded important findings using markdown formatting. Identify key trends, competitor landscape, opportunities, and challenges relevant to the Indian region. Prioritize up-to-date information:\n\nResearch Query: ${query}`
        }]
      },
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
        topP: 0.9,
        topK: 32,
        maxOutputTokens: 2048,
      }
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const links: GroundingLink[] = [];

    for (const chunk of groundingChunks) {
      if ((chunk as any).web) {
        links.push({ uri: (chunk as any).web.uri, title: (chunk as any).web.title });
      }
      // Add other grounding types if needed, e.g., maps
      // else if ((chunk as any).maps) {
      //   links.push({ uri: (chunk as any).maps.uri, title: (chunk as any).maps.title });
      // }
    }

    return { text: response.text || 'No market research could be generated.', links };
  } catch (error) {
    console.error('Error performing market research:', error);
    throw new Error(`Failed to perform market research: ${(error as Error).message}`);
  }
};

// --- Pitch Deck Content Generator ---
export const generatePitchDeckContent = async (businessDetails: string): Promise<PitchDeckSection[]> => {
  try {
    const ai = getGenAI();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Structured JSON output
      contents: {
        parts: [{
          text: `Generate concise and compelling content for a pitch deck for a business operating in the Indian market, based on the following business details. Structure the output as a JSON array of sections, where each section has a 'title' and 'content' (an array of strings). Focus on Problem, Solution, Market Opportunity, and Competitive Advantage, tailored for the Indian context. Ensure each content point is clear and highlights key aspects.\n\nBusiness Details: ${businessDetails}`
        }]
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: 'The title of the pitch deck section (e.g., Problem, Solution).'
              },
              content: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                },
                description: 'Bullet points or paragraphs for the section content.'
              }
            },
            required: ['title', 'content'],
          }
        },
        temperature: 0.7,
        topP: 0.9,
        topK: 32,
        maxOutputTokens: 2048,
      }
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      return [];
    }
    // Attempt to parse the JSON string.
    const parsedContent: PitchDeckSection[] = JSON.parse(jsonStr);
    return parsedContent;

  } catch (error) {
    console.error('Error generating pitch deck content:', error);
    const errorMessage = (error as Error).message;
    if (errorMessage.includes('Unexpected token') || errorMessage.includes('JSON')) {
      return [{ title: 'Error Processing Pitch Deck', content: ['Could not parse the response into a structured format. Please try again or refine your input.'] }];
    }
    throw new Error(`Failed to generate pitch deck content: ${errorMessage}`);
  }
};

// --- AI Business Advisor (Chatbot) ---
export const startChatSession = (): Chat => {
  const ai = getGenAI();
  return ai.chats.create({
    model: 'gemini-3-flash-preview', // Model for conversational tasks
    config: {
      systemInstruction: 'You are an experienced and helpful AI business advisor with expertise in the Indian market. Provide concise and actionable advice to entrepreneurs. Always consider the Indian business landscape, regulations, and consumer behavior. Always present information in a clear, systematic way, using headings, bullet points, or numbered lists, and bolding crucial details for easy comprehension.',
      temperature: 0.7,
      topP: 0.9,
      topK: 32,
    },
  });
};

export async function* sendChatMessage(chat: Chat, message: string) {
  try {
    const streamResponse = await chat.sendMessageStream({ message });
    for await (const chunk of streamResponse) {
      yield chunk.text;
    }
  } catch (error) {
    console.error('Error sending chat message:', error);
    throw new Error(`Failed to send message: ${(error as Error).message}`);
  }
}

// --- Business Plan Maker ---
export const generateBusinessPlan = async (businessDetails: string): Promise<BusinessPlanSection[]> => {
  try {
    const ai = getGenAI();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Structured JSON output for complex tasks
      contents: {
        parts: [{
          text: `Generate a comprehensive business plan content for a business operating in the Indian region, based on the following details. Structure the output as a JSON array of sections. Each section should have a 'title' and 'content' (an array of detailed paragraphs or bullet points). Ensure all advice and details are relevant to the Indian business environment. Systematically organize the content within each section with clear headings, subheadings, bullet points, and bolded key details for clarity and impact, using markdown formatting.\n\nBusiness Details: ${businessDetails}`
        }]
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: 'The title of the business plan section (e.g., Executive Summary).'
              },
              content: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                },
                description: 'Detailed content for the section, as paragraphs or bullet points.'
              }
            },
            required: ['title', 'content'],
          }
        },
        temperature: 0.7,
        topP: 0.9,
        topK: 32,
        maxOutputTokens: 4096, // Increased tokens for a more comprehensive plan
      }
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      return [];
    }
    const parsedContent: BusinessPlanSection[] = JSON.parse(jsonStr);
    return parsedContent;

  } catch (error) {
    console.error('Error generating business plan:', error);
    const errorMessage = (error as Error).message;
    if (errorMessage.includes('Unexpected token') || errorMessage.includes('JSON')) {
      return [{ title: 'Error Processing Business Plan', content: ['Could not parse the response into a structured format. Please try again or refine your input.'] }];
    }
    throw new Error(`Failed to generate business plan: ${errorMessage}`);
  }
};
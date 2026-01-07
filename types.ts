// types.ts

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  isStreaming?: boolean;
  feedback?: 'liked' | 'disliked' | null; // NEW: Add feedback property
}

export interface GroundingLink {
  uri: string;
  title?: string;
}

export interface PitchDeckContent {
  recipeName: string;
  ingredients: string[];
}

export enum Feature {
  IDEA_GENERATOR = 'idea-generator',
  MARKET_RESEARCH = 'market-research',
  PITCH_DECK_ASSISTANT = 'pitch-deck-assistant',
  AI_BUSINESS_ADVISOR = 'ai-business-advisor',
  BUSINESS_PLAN_MAKER = 'business-plan-maker',
  SETTINGS = 'settings', // New: for the settings page
  ORGANIZATION_PROFILE = 'organization-profile', // New: for the organization profile setup
}

export interface PitchDeckSection {
  title: string;
  content: string[];
}

export interface BusinessPlanSection {
  title: string;
  content: string[];
}

export interface OrganizationProfileData {
  name: string;
  industry: string;
  legalForm: string;
  businessType: string;
  modeOfOperation: string;
  establishmentYear: number | null;
  description: string;
}
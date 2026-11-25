export interface ICitation {
  sourceTitle: string;
  excerpt: string;
  chapterOrVerse?: string;
}

export interface IChatMessage {
  _id?: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  citations?: ICitation[];
  isRedFlagEscalation?: boolean;
  createdAt: string;
}

export interface IChatSession {
  _id: string;
  userId?: string;
  title: string;
  language: 'en' | 'hi' | 'kn';
  category: 'general' | 'prakriti' | 'symptoms' | 'herbs' | 'diet';
  messages: IChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface IAiChatResponse {
  message: string;
  citations: ICitation[];
  isRedFlagEscalation: boolean;
  suggestedFollowUps: string[];
  disclaimer: string;
}

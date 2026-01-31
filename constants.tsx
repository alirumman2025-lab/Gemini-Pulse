
import React from 'react';
import { ModelOption } from './types';

export const MODELS: ModelOption[] = [
  {
    id: 'gemini-3-flash-preview',
    name: 'Flash 3',
    description: 'Balanced speed and intelligence for daily workflows.',
    icon: '🚀',
    color: 'text-blue-400'
  },
  {
    id: 'gemini-3-pro-preview',
    name: 'Pro 3',
    description: 'Maximum intelligence for complex reasoning and coding.',
    icon: '🧠',
    color: 'text-purple-400'
  }
];

export const SYSTEM_PROMPTS = {
  default: "You are Gemini Pulse, a helpful AI assistant. Provide concise, accurate, and helpful answers.",
  creative: "You are a creative writing assistant. Help the user brainstorm ideas, edit text, and refine their style.",
  coding: "You are an expert software engineer. Provide clean, efficient code and explain your reasoning clearly."
};

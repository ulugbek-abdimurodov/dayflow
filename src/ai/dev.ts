import { config } from 'dotenv';
config();

import '@/ai/flows/schedule-generation.ts';
import '@/ai/flows/prompt-based-task-suggestions.ts';

'use server';

import { generateSchedule, type ScheduleGenerationInput } from '@/ai/flows/schedule-generation';

export async function handleGenerateSchedule(input: ScheduleGenerationInput) {
  try {
    const result = await generateSchedule(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to generate schedule: ${errorMessage}` };
  }
}

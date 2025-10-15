// schedule-generation.ts
'use server';

/**
 * @fileOverview AI-powered schedule generation flow.
 *
 * This file defines a Genkit flow that automatically generates a daily schedule based on user-defined tasks,
 * their priorities, and estimated durations, optimizing for productivity.
 *
 * @fileOverview A schedule generation AI agent.
 *
 * - generateSchedule - A function that handles the schedule generation process.
 * - ScheduleGenerationInput - The input type for the generateSchedule function.
 * - ScheduleGenerationOutput - The return type for the generateSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaskSchema = z.object({
  name: z.string().describe('The name of the task.'),
  duration: z.number().describe('The estimated duration of the task in minutes.'),
  priority: z.enum(['high', 'medium', 'low']).describe('The priority of the task.'),
});

const FixedEventSchema = z.object({
  name: z.string().describe('The name of the fixed event.'),
  startTime: z.string().describe('The start time of the fixed event (e.g., 9:00 AM).'),
  duration: z.number().describe('The duration of the fixed event in minutes.'),
});

const ScheduleGenerationInputSchema = z.object({
  tasks: z.array(TaskSchema).describe('The list of tasks to schedule.'),
  fixedEvents: z.array(FixedEventSchema).optional().describe('The list of fixed events already scheduled.'),
});

export type ScheduleGenerationInput = z.infer<typeof ScheduleGenerationInputSchema>;

const ScheduledTaskSchema = z.object({
  name: z.string().describe('The name of the task.'),
  startTime: z.string().describe('The start time of the task (e.g., 9:00 AM).'),
  endTime: z.string().describe('The end time of the task (e.g., 10:00 AM).'),
});

const ScheduleGenerationOutputSchema = z.object({
  scheduledTasks: z.array(ScheduledTaskSchema).describe('The list of scheduled tasks with start and end times.'),
  unScheduledTasks: z.array(TaskSchema).optional().describe('The list of tasks that could not be scheduled.'),
});

export type ScheduleGenerationOutput = z.infer<typeof ScheduleGenerationOutputSchema>;

export async function generateSchedule(input: ScheduleGenerationInput): Promise<ScheduleGenerationOutput> {
  return scheduleGenerationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scheduleGenerationPrompt',
  input: {schema: ScheduleGenerationInputSchema},
  output: {schema: ScheduleGenerationOutputSchema},
  prompt: `You are an AI scheduling assistant. Your goal is to create an optimized daily schedule for the user, considering their tasks, priorities, and any fixed events they have.

  Prioritize tasks based on their priority (high, medium, low) and estimate duration. Fit the tasks around the user's existing fixed events.

  Tasks:
  {{#each tasks}}
  - Name: {{name}}, Duration: {{duration}} minutes, Priority: {{priority}}
  {{/each}}

  Fixed Events:
  {{#if fixedEvents}}
  {{#each fixedEvents}}
  - Name: {{name}}, Start Time: {{startTime}}, Duration: {{duration}} minutes
  {{/each}}
  {{else}}
  No fixed events.
  {{/if}}

  Please provide the schedule in JSON format, including the start and end time for each scheduled task. If a task cannot be scheduled, include it in the unscheduledTasks array. Do not leave tasks unscheduled unless there is a conflict with a fixed event. All times must be given in 12 hour format. For example, 9:00 AM and 2:00 PM.
  Ensure that all tasks are scheduled within a 24 hour period. Do not schedule tasks outside of this period.
  `, 
});

const scheduleGenerationFlow = ai.defineFlow(
  {
    name: 'scheduleGenerationFlow',
    inputSchema: ScheduleGenerationInputSchema,
    outputSchema: ScheduleGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);


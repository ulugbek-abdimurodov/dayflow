'use server';

/**
 * @fileOverview Task suggestion flow based on a prompt.
 *
 * - suggestTasks - A function that takes a prompt and returns suggested tasks.
 * - SuggestTasksInput - The input type for the suggestTasks function, which is a prompt string.
 * - SuggestTasksOutput - The return type for the suggestTasks function, which is a list of suggested tasks.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTasksInputSchema = z.object({
  prompt: z
    .string()
    .describe("A prompt to generate task suggestions.  For example, 'things I should do today'."),
});
export type SuggestTasksInput = z.infer<typeof SuggestTasksInputSchema>;

const SuggestTasksOutputSchema = z.object({
  tasks: z.array(z.string()).describe('A list of suggested tasks.'),
});
export type SuggestTasksOutput = z.infer<typeof SuggestTasksOutputSchema>;

export async function suggestTasks(input: SuggestTasksInput): Promise<SuggestTasksOutput> {
  return suggestTasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTasksPrompt',
  input: {schema: SuggestTasksInputSchema},
  output: {schema: SuggestTasksOutputSchema},
  prompt: `Based on the prompt: {{{prompt}}}, suggest a list of tasks that the user should do.  The tasks should be short and actionable. Return the tasks as a JSON array of strings.`,
});

const suggestTasksFlow = ai.defineFlow(
  {
    name: 'suggestTasksFlow',
    inputSchema: SuggestTasksInputSchema,
    outputSchema: SuggestTasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

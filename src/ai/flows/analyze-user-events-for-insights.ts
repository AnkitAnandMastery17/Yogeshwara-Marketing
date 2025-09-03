'use server';
/**
 * @fileOverview Analyzes user interaction events tracked via Firebase Analytics and provides key insights into user behavior.
 *
 * - analyzeUserEventsForInsights - A function that analyzes user events and provides insights.
 * - AnalyzeUserEventsInput - The input type for the analyzeUserEventsForInsights function.
 * - AnalyzeUserEventsOutput - The return type for the analyzeUserEventsForInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserEventsInputSchema = z.object({
  userEvents: z.array(z.string()).describe('A list of user event names from Firebase Analytics.'),
});
export type AnalyzeUserEventsInput = z.infer<typeof AnalyzeUserEventsInputSchema>;

const AnalyzeUserEventsOutputSchema = z.object({
  keyInsights: z.string().describe('Key insights into user behavior based on the provided events.'),
});
export type AnalyzeUserEventsOutput = z.infer<typeof AnalyzeUserEventsOutputSchema>;

export async function analyzeUserEventsForInsights(input: AnalyzeUserEventsInput): Promise<AnalyzeUserEventsOutput> {
  return analyzeUserEventsForInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUserEventsPrompt',
  input: {schema: AnalyzeUserEventsInputSchema},
  output: {schema: AnalyzeUserEventsOutputSchema},
  prompt: `You are a marketing analyst expert. Analyze the following user events from Firebase Analytics and provide key insights into user behavior, focusing on the most impactful events. Provide actionable recommendations based on your insights.\n\nUser Events: {{{userEvents}}}`,
});

const analyzeUserEventsForInsightsFlow = ai.defineFlow(
  {
    name: 'analyzeUserEventsForInsightsFlow',
    inputSchema: AnalyzeUserEventsInputSchema,
    outputSchema: AnalyzeUserEventsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

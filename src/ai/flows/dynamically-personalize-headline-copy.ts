'use server';
/**
 * @fileOverview A flow for dynamically personalizing headline copy based on user interactions and goals.
 *
 * - personalizeHeadline - A function that personalizes the headline copy.
 * - PersonalizeHeadlineInput - The input type for the personalizeHeadline function.
 * - PersonalizeHeadlineOutput - The return type for the personalizeHeadline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeHeadlineInputSchema = z.object({
  headline: z.string().describe('The original headline copy.'),
  userGoals: z
    .string()
    .describe('A description of the user goals that the user is trying to accomplish.'),
  userInteractions: z
    .string()
    .describe('A description of recent user interactions on the website.'),
});
export type PersonalizeHeadlineInput = z.infer<typeof PersonalizeHeadlineInputSchema>;

const PersonalizeHeadlineOutputSchema = z.object({
  personalizedHeadline: z.string().describe('The personalized headline copy.'),
});
export type PersonalizeHeadlineOutput = z.infer<typeof PersonalizeHeadlineOutputSchema>;

export async function personalizeHeadline(input: PersonalizeHeadlineInput): Promise<PersonalizeHeadlineOutput> {
  return personalizeHeadlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeHeadlinePrompt',
  input: {schema: PersonalizeHeadlineInputSchema},
  output: {schema: PersonalizeHeadlineOutputSchema},
  prompt: `You are an expert copywriter specializing in personalizing headline copy to maximize user engagement.

You will use the user's goals and recent interactions on the website to tailor the headline copy.

Original Headline: {{{headline}}}
User Goals: {{{userGoals}}}
User Interactions: {{{userInteractions}}}

Personalized Headline:`,
});

const personalizeHeadlineFlow = ai.defineFlow(
  {
    name: 'personalizeHeadlineFlow',
    inputSchema: PersonalizeHeadlineInputSchema,
    outputSchema: PersonalizeHeadlineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {personalizedHeadline: output!.personalizedHeadline};
  }
);

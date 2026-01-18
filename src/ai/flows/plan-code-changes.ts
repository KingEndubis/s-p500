'use server';

/**
 * @fileOverview An AI agent that creates a development plan for new features.
 *
 * - planCodeChanges - A function that generates a plan for implementing a new feature.
 * - PlanCodeChangesInput - The input type for the planCodeChanges function.
 * - PlanCodeChangesOutput - The return type for the planCodeChanges function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { PlanCodeChangesInputSchema, PlanCodeChangesOutputSchema } from '../schemas';

export type PlanCodeChangesInput = z.infer<typeof PlanCodeChangesInputSchema>;
export type PlanCodeChangesOutput = z.infer<typeof PlanCodeChangesOutputSchema>;

export async function planCodeChanges(input: PlanCodeChangesInput): Promise<PlanCodeChangesOutput> {
  return planCodeChangesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'planCodeChangesPrompt',
  input: {schema: PlanCodeChangesInputSchema},
  output: {schema: PlanCodeChangesOutputSchema},
  prompt: `You are an expert AI software architect specializing in Next.js, React, and Tailwind CSS applications. Your task is to receive a feature description and create a high-level implementation plan.

You do not write code. You only provide a plan outlining which files to create or modify and what changes are needed in each file.

The current application stack is:
- Next.js with App Router
- React with Server Components and Client Components ('use client')
- Tailwind CSS for styling
- shadcn/ui for UI components (located in src/components/ui)
- Genkit for AI flows (in src/ai/flows)
- Server Actions for form submissions (in src/app/actions.ts)

Given the following feature request, create a step-by-step plan.

Feature Request: {{{featureDescription}}}

Your plan should be a list of file modifications. For each file, provide the full path and a description of the necessary changes. Be specific but concise.`,
});

const planCodeChangesFlow = ai.defineFlow(
  {
    name: 'planCodeChangesFlow',
    inputSchema: PlanCodeChangesInputSchema,
    outputSchema: PlanCodeChangesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

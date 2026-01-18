'use server';

/**
 * @fileOverview An AI sub-agent for reviewing trading recommendation inputs.
 *
 * - reviewTradingInputs - A function that reviews inputs for quality and completeness.
 * - ReviewTradingInputsOutput - The return type for the reviewTradingInputs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { GenerateTradingRecommendationsInputSchema, ReviewTradingInputsOutputSchema } from '../schemas';

export type ReviewTradingInputsOutput = z.infer<typeof ReviewTradingInputsOutputSchema>;

export async function reviewTradingInputs(input: z.infer<typeof GenerateTradingRecommendationsInputSchema>): Promise<ReviewTradingInputsOutput> {
  return reviewTradingInputsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reviewTradingInputsPrompt',
  input: {schema: GenerateTradingRecommendationsInputSchema},
  output: {schema: ReviewTradingInputsOutputSchema},
  prompt: `You are a quality assurance sub-agent for an AI trading recommendation system. Your job is to review the inputs provided for generating a trading recommendation for the S&P 500 ETF (SPY) and ensure they are high-quality.

The inputs should be clear, relevant, and sufficient to make an informed trading decision. Check for contradictions, vagueness, or missing critical context (like current price, volume, key support/resistance levels, or major economic indicators).

Provided Inputs:
- Real-time Data: {{{realTimeData}}}
- Historical Analysis: {{{historicalAnalysis}}}
- News Events: {{{newsEvents}}}

Based on your review, are these inputs sufficient and high-quality? Provide concise, constructive feedback. If the inputs are good, say so. If they are weak, explain why and what's missing.`,
});

const reviewTradingInputsFlow = ai.defineFlow(
  {
    name: 'reviewTradingInputsFlow',
    inputSchema: GenerateTradingRecommendationsInputSchema,
    outputSchema: ReviewTradingInputsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

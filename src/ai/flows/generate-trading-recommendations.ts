'use server';

/**
 * @fileOverview A trading recommendation AI agent.
 *
 * - generateTradingRecommendations - A function that generates trading recommendations based on real-time data, historical analysis, and news events.
 * - GenerateTradingRecommendationsInput - The input type for the generateTradingRecommendations function.
 * - GenerateTradingRecommendationsOutput - The return type for the generateTradingRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTradingRecommendationsInputSchema = z.object({
  realTimeData: z.string().describe('Real-time market data for the S&P 500 ETF.'),
  historicalAnalysis: z.string().describe('Historical analysis of the S&P 500 ETF, including patterns and support/resistance levels.'),
  newsEvents: z.string().describe('Recent news events and government updates impacting the S&P 500 ETF.'),
});
export type GenerateTradingRecommendationsInput = z.infer<typeof GenerateTradingRecommendationsInputSchema>;

const GenerateTradingRecommendationsOutputSchema = z.object({
  recommendation: z.string().describe('A trading recommendation based on the provided data.'),
  confidenceLevel: z.number().describe('The confidence level (0-1) for the recommendation.'),
  rationale: z.string().describe('The rationale behind the recommendation.'),
});
export type GenerateTradingRecommendationsOutput = z.infer<typeof GenerateTradingRecommendationsOutputSchema>;

export async function generateTradingRecommendations(input: GenerateTradingRecommendationsInput): Promise<GenerateTradingRecommendationsOutput> {
  return generateTradingRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTradingRecommendationsPrompt',
  input: {schema: GenerateTradingRecommendationsInputSchema},
  output: {schema: GenerateTradingRecommendationsOutputSchema},
  prompt: `You are an AI-powered trading advisor specializing in S\&P 500 ETF options trading.  Your goal is to provide clear, concise, and actionable trading recommendations based on the latest information.

  Analyze the following data to generate a trading recommendation. Consider potential risks and rewards.

  Real-time Data: {{{realTimeData}}}
  Historical Analysis: {{{historicalAnalysis}}}
  News Events: {{{newsEvents}}}

  Format your response as follows:

  Recommendation: [BUY/SELL/HOLD]
  Confidence Level: [0-1, e.g., 0.85]
  Rationale: [Explanation of the recommendation based on the data provided]`,
});

const generateTradingRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateTradingRecommendationsFlow',
    inputSchema: GenerateTradingRecommendationsInputSchema,
    outputSchema: GenerateTradingRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

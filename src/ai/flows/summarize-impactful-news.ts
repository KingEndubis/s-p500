'use server';

/**
 * @fileOverview Summarizes relevant financial news articles and government updates impacting the S&P 500 ETF.
 *
 * - summarizeImpactfulNews - A function that handles the summarization process.
 * - SummarizeImpactfulNewsInput - The input type for the summarizeImpactfulNews function.
 * - SummarizeImpactfulNewsOutput - The return type for the summarizeImpactfulNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeImpactfulNewsInputSchema = z.object({
  newsArticle: z.string().describe('The content of the news article or government update.'),
});
export type SummarizeImpactfulNewsInput = z.infer<typeof SummarizeImpactfulNewsInputSchema>;

const SummarizeImpactfulNewsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the news article and its potential impact on the S&P 500 ETF.'),
});
export type SummarizeImpactfulNewsOutput = z.infer<typeof SummarizeImpactfulNewsOutputSchema>;

export async function summarizeImpactfulNews(input: SummarizeImpactfulNewsInput): Promise<SummarizeImpactfulNewsOutput> {
  return summarizeImpactfulNewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeImpactfulNewsPrompt',
  input: {schema: SummarizeImpactfulNewsInputSchema},
  output: {schema: SummarizeImpactfulNewsOutputSchema},
  prompt: `You are a financial analyst specializing in the S&P 500 ETF.

  Summarize the following news article or government update and explain its potential impact on the S&P 500 ETF. Be concise and focus on the key takeaways.

  News Article/Update: {{{newsArticle}}}`,
});

const summarizeImpactfulNewsFlow = ai.defineFlow(
  {
    name: 'summarizeImpactfulNewsFlow',
    inputSchema: SummarizeImpactfulNewsInputSchema,
    outputSchema: SummarizeImpactfulNewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

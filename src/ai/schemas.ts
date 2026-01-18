import {z} from 'genkit';

export const GenerateTradingRecommendationsInputSchema = z.object({
  realTimeData: z.string().describe('Real-time market data for the S&P 500 ETF.'),
  historicalAnalysis: z.string().describe('Historical analysis of the S&P 500 ETF, including patterns and support/resistance levels.'),
  newsEvents: z.string().describe('Recent news events and government updates impacting the S&P 500 ETF.'),
});

export const GenerateTradingRecommendationsOutputSchema = z.object({
  recommendation: z.string().describe('A trading recommendation based on the provided data.'),
  confidenceLevel: z.number().describe('The confidence level (0-1) for the recommendation.'),
  rationale: z.string().describe('The rationale behind the recommendation.'),
});

export const ReviewTradingInputsOutputSchema = z.object({
  isSufficient: z.boolean().describe('Whether the inputs are sufficient and high-quality for making a trading recommendation.'),
  feedback: z.string().describe('Constructive feedback on the inputs, suggesting improvements, pointing out missing information, or confirming they are good.'),
});

export const SummarizeImpactfulNewsInputSchema = z.object({
  newsArticle: z.string().describe('The content of the news article or government update.'),
});

export const SummarizeImpactfulNewsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the news article and its potential impact on the S&P 500 ETF.'),
});

export const PlanCodeChangesInputSchema = z.object({
  featureDescription: z.string().describe('A description of the new feature or change requested.'),
});

export const PlanCodeChangesOutputSchema = z.object({
  plan: z.array(z.object({
    filePath: z.string().describe('The full path to the file that needs to be modified or created.'),
    changeDescription: z.string().describe('A detailed description of the changes required for this file.'),
  })).describe('A step-by-step plan of file modifications.'),
  summary: z.string().describe('A concise summary of the overall implementation plan.'),
});

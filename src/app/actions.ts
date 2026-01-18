'use server';
import { summarizeImpactfulNews } from '@/ai/flows/summarize-impactful-news';
import { generateTradingRecommendations, type GenerateTradingRecommendationsOutput } from '@/ai/flows/generate-trading-recommendations';
import { z } from 'zod';

export async function getNewsSummary(prevState: { summary?: string; error?: string }, formData: FormData): Promise<{ summary?: string; error?: string }> {
  const schema = z.object({
    newsArticle: z.string().min(20, 'Article content is too short.'),
  });
  const validatedFields = schema.safeParse({
    newsArticle: formData.get('newsArticle'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.newsArticle?.[0],
    };
  }

  try {
    const result = await summarizeImpactfulNews({ newsArticle: validatedFields.data.newsArticle });
    return { summary: result.summary, error: undefined };
  } catch (e) {
    return { summary: undefined, error: 'Failed to summarize news. Please try again.' };
  }
}

export async function getTradingRecommendation(
    prevState: { recommendation?: GenerateTradingRecommendationsOutput, error?: string },
    formData: FormData
): Promise<{ recommendation?: GenerateTradingRecommendationsOutput, error?: string }> {
    const schema = z.object({
        realTimeData: z.string().min(1, 'Real-time data is required.'),
        historicalAnalysis: z.string().min(1, 'Historical analysis is required.'),
        newsEvents: z.string().min(1, 'News events are required.'),
    });

    const data = {
        realTimeData: formData.get('realTimeData'),
        historicalAnalysis: formData.get('historicalAnalysis'),
        newsEvents: formData.get('newsEvents'),
    }

    const validatedFields = schema.safeParse(data);

    if (!validatedFields.success) {
        const errors = validatedFields.error.flatten().fieldErrors;
        return {
            error: Object.values(errors).flat().join(' '),
        };
    }

    try {
        const result = await generateTradingRecommendations(validatedFields.data);
        return { recommendation: result, error: undefined };
    } catch (e) {
        return { recommendation: undefined, error: 'Failed to generate recommendation. Please try again.' };
    }
}

'use server';
import { summarizeImpactfulNews } from '@/ai/flows/summarize-impactful-news';
import { generateTradingRecommendations, type GenerateTradingRecommendationsOutput } from '@/ai/flows/generate-trading-recommendations';
import { reviewTradingInputs, type ReviewTradingInputsOutput } from '@/ai/flows/review-trading-inputs';
import { planCodeChanges, type PlanCodeChangesOutput } from '@/ai/flows/plan-code-changes';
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

export async function handleRecommendationAction(
    prevState: { recommendation?: GenerateTradingRecommendationsOutput, review?: ReviewTradingInputsOutput, error?: string },
    formData: FormData
): Promise<{ recommendation?: GenerateTradingRecommendationsOutput, review?: ReviewTradingInputsOutput, error?: string }> {
    const schema = z.object({
        realTimeData: z.string().min(1, 'Real-time data is required.'),
        historicalAnalysis: z.string().min(1, 'Historical analysis is required.'),
        newsEvents: z.string().min(1, 'News events is required.'),
        action: z.enum(['review', 'recommend']),
    });

    const data = {
        realTimeData: formData.get('realTimeData'),
        historicalAnalysis: formData.get('historicalAnalysis'),
        newsEvents: formData.get('newsEvents'),
        action: formData.get('action'),
    }

    const validatedFields = schema.safeParse(data);

    if (!validatedFields.success) {
        const errors = validatedFields.error.flatten().fieldErrors;
        return {
            error: Object.values(errors).flat().join(' '),
        };
    }
    
    const { action, ...inputData } = validatedFields.data;

    if (action === 'review') {
        try {
            const result = await reviewTradingInputs(inputData);
            return { review: result, error: undefined, recommendation: undefined };
        } catch (e) {
            return { review: undefined, error: 'Failed to review inputs. Please try again.' };
        }
    } else if (action === 'recommend') {
        try {
            const result = await generateTradingRecommendations(inputData);
            return { recommendation: result, error: undefined, review: undefined };
        } catch (e) {
            return { recommendation: undefined, error: 'Failed to generate recommendation. Please try again.' };
        }
    }

    return { error: 'Invalid action.' };
}

export async function handlePlanGeneratorAction(
    prevState: { plan?: PlanCodeChangesOutput; error?: string },
    formData: FormData
): Promise<{ plan?: PlanCodeChangesOutput; error?: string }> {
  const schema = z.object({
    featureDescription: z.string().min(10, 'Feature description is too short.'),
  });
  
  const validatedFields = schema.safeParse({
    featureDescription: formData.get('featureDescription'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.featureDescription?.[0],
    };
  }

  try {
    const result = await planCodeChanges({ featureDescription: validatedFields.data.featureDescription });
    return { plan: result, error: undefined };
  } catch (e) {
    return { plan: undefined, error: 'Failed to generate plan. Please try again.' };
  }
}

try {
  const puter = (await import('puter')).default;
  const keys = await puter.ai.getApiKeys();
  const googleKey = keys.find((k: any) => k.provider === 'google');
  if (googleKey?.key) {
    process.env.GEMINI_API_KEY = googleKey.key;
    console.log('Loaded GEMINI_API_KEY from Puter.js');
  } else {
    console.warn('Could not find Google API key in Puter.js');
  }
} catch (error) {
  console.error('Failed to load API key from Puter.js:', error);
}

import '@/ai/flows/generate-trading-recommendations.ts';
import '@/ai/flows/summarize-impactful-news.ts';
import '@/ai/flows/review-trading-inputs.ts';
import '@/ai/flows/plan-code-changes.ts';

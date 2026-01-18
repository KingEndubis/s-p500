'use client';

import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { handleRecommendationAction } from '@/app/actions';
import { Loader2, Zap, SearchCheck } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import type { GenerateTradingRecommendationsOutput } from '@/ai/flows/generate-trading-recommendations';
import type { ReviewTradingInputsOutput } from '@/ai/flows/review-trading-inputs';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useActionState } from 'react';
import { cn } from '@/lib/utils';

const initialState: {
    recommendation?: GenerateTradingRecommendationsOutput,
    review?: ReviewTradingInputsOutput,
    error?: string,
} = {
  recommendation: undefined,
  review: undefined,
  error: undefined,
};

function RecommendationButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" name="action" value="recommend" disabled={pending} className="flex-1">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      <Zap className="mr-2 h-4 w-4" /> Get Recommendation
    </Button>
  );
}

function ReviewButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" name="action" value="review" variant="outline" disabled={pending} className="flex-1">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      <SearchCheck className="mr-2 h-4 w-4" /> Review Inputs
    </Button>
  );
}

export default function RecommendationCard() {
  const [state, formAction] = useActionState(handleRecommendationAction, initialState);
  const { toast } = useToast();

   useEffect(() => {
    if (state.error) {
      toast({
        title: "Action Error",
        description: state.error,
        variant: "destructive"
      })
    }
  }, [state.error, toast])

  const getRecommendationBadge = (rec: string | undefined) => {
    if (!rec) return null;
    switch (rec.toUpperCase()) {
        case 'BUY': return <Badge className="bg-emerald-600 hover:bg-emerald-600/90 border-transparent text-primary-foreground">BUY</Badge>;
        case 'SELL': return <Badge variant="destructive">SELL</Badge>;
        case 'HOLD': return <Badge variant="secondary">HOLD</Badge>;
        default: return <Badge>{rec}</Badge>;
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">AI Trading Recommendation</CardTitle>
        <CardDescription>Provide context, get an AI review, then a trading recommendation for SPY.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col space-y-4">
        <form action={formAction} className="space-y-4">
            <div className='space-y-1.5'>
                <Label htmlFor="realTimeData">Real-time Data</Label>
                <Input name="realTimeData" id="realTimeData" placeholder="e.g., SPY at $451.20, volume increasing" required />
            </div>
            <div className='space-y-1.5'>
                <Label htmlFor="historicalAnalysis">Historical Analysis</Label>
                <Textarea name="historicalAnalysis" id="historicalAnalysis" placeholder="e.g., Approaching resistance at $452.50" required />
            </div>
            <div className='space-y-1.5'>
                <Label htmlFor="newsEvents">News Events</Label>
                <Textarea name="newsEvents" id="newsEvents" placeholder="e.g., Favorable inflation report released" required />
            </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <ReviewButton />
            <RecommendationButton />
          </div>
        </form>
        
        <div className="flex-1 space-y-4">
            {state?.review && (
              <div className="space-y-4 rounded-lg border bg-card p-4 animate-in fade-in-0">
                <div className={cn("p-4 rounded-md", state.review.isSufficient ? 'bg-emerald-50 dark:bg-emerald-950' : 'bg-amber-50 dark:bg-amber-950' )}>
                    <h3 className="font-semibold text-foreground mb-2">Input Review:</h3>
                    <p className={cn("text-sm", state.review.isSufficient ? 'text-emerald-800 dark:text-emerald-200' : 'text-amber-800 dark:text-amber-200')}>{state.review.feedback}</p>
                </div>
              </div>
            )}
            {state?.recommendation && (
              <div className="space-y-4 rounded-lg border bg-card p-4 animate-in fade-in-0">
                <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-foreground">Recommendation:</h3>
                    {getRecommendationBadge(state.recommendation.recommendation)}
                </div>
                
                <div className='space-y-2'>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Confidence Level</span>
                        <span className="font-semibold">{Math.round(state.recommendation.confidenceLevel * 100)}%</span>
                    </div>
                    <Progress value={state.recommendation.confidenceLevel * 100} className="h-2" />
                </div>

                <div className='space-y-2'>
                    <h4 className="font-semibold text-sm text-foreground">Rationale:</h4>
                    <p className="text-sm text-muted-foreground">{state.recommendation.rationale}</p>
                </div>
              </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}

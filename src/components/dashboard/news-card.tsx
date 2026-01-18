'use client';

import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { getNewsSummary } from '@/app/actions';
import { Loader2, Newspaper } from 'lucide-react';
import { useEffect, useActionState } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  summary: undefined,
  error: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      <Newspaper className="mr-2 h-4 w-4" />
      Analyze News
    </Button>
  );
}

export default function NewsCard() {
  const [state, formAction] = useActionState(getNewsSummary, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        title: "Analysis Error",
        description: state.error,
        variant: "destructive"
      })
    }
  }, [state.error, toast])
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">News Analysis</CardTitle>
        <CardDescription>Paste a news article to get an AI-powered summary of its market impact.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <Textarea
            name="newsArticle"
            placeholder="Paste news article content here..."
            className="min-h-[150px]"
            required
          />
          <SubmitButton />
        </form>
        {state?.summary && (
          <div className="mt-4 space-y-2 rounded-lg border bg-card p-4">
            <h3 className="font-semibold text-foreground">Summary:</h3>
            <p className="text-sm text-muted-foreground">{state.summary}</p>

          </div>
        )}
      </CardContent>
    </Card>
  );
}

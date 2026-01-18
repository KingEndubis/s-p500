'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { handlePlanGeneratorAction } from '@/app/actions';
import { GitCommit, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { PlanCodeChangesOutput } from '@/ai/flows/plan-code-changes';
import { ScrollArea } from '../ui/scroll-area';

const initialState: {
    plan?: PlanCodeChangesOutput,
    error?: string,
} = {
  plan: undefined,
  error: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      <GitCommit className="mr-2 h-4 w-4" />
      Generate Plan
    </Button>
  );
}

export default function GithubAgentCard() {
  const [state, formAction] = useActionState(handlePlanGeneratorAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        title: 'Planning Error',
        description: state.error,
        variant: 'destructive',
      });
    }
  }, [state.error, toast]);

  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader>
        <CardTitle className="font-headline">GitHub Integration Agent</CardTitle>
        <CardDescription>
          Describe a new feature or change, and the AI agent will generate a development plan. This simulates a planning step before committing code to GitHub.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form action={formAction} className="space-y-4">
          <Textarea
            name="featureDescription"
            placeholder="e.g., 'Add a user profile page that shows their saved alerts'..."
            className="min-h-[100px]"
            required
          />
          <SubmitButton />
        </form>
        {state?.plan && (
          <div className="mt-4 space-y-4 rounded-lg border bg-card p-4">
            <h3 className="font-semibold text-foreground">Implementation Plan:</h3>
            <p className="text-sm text-muted-foreground">{state.plan.summary}</p>
            <ScrollArea className="h-72 w-full rounded-md border p-4">
              <div className="space-y-6">
                {state.plan.plan.map((change, index) => (
                  <div key={index} className="space-y-2">
                    <p className="font-mono text-xs font-semibold text-foreground bg-secondary/50 rounded px-2 py-1">{change.filePath}</p>
                    <p className="text-sm text-muted-foreground pl-2 border-l-2 ml-2">{change.changeDescription}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

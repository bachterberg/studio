'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { findRelevantServicesAction } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Info, Lightbulb, Loader2, ServerCrash, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Link from 'next/link';

const initialState = {
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full sm:w-auto" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Analyze My Project
    </Button>
  );
}

export function FinderClient() {
  const [state, formAction] = useFormState(findRelevantServicesAction, initialState);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.success && state.data) {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state]);


  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6">
          <form action={formAction} className="space-y-4">
            <div>
              <label htmlFor="projectDescription" className="block text-sm font-medium text-foreground mb-2">
                Project Description
              </label>
              <Textarea
                id="projectDescription"
                name="projectDescription"
                placeholder="e.g., 'We are decommissioning a production line and need to remove three large stamping presses from our facility. We also need to cap the existing electrical and hydraulic lines left behind.'"
                className="min-h-[150px]"
                required
              />
            </div>
            {!state.success && state.message && (
              <Alert variant="destructive">
                <Info className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>
      
      <div ref={resultsRef}>
        {state.success && state.data && (
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                        <Sparkles className="text-primary"/>
                        AI Analysis Complete
                    </CardTitle>
                    <CardDescription>Based on your project description, here are our recommendations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold flex items-center gap-2"><Lightbulb className="text-primary"/> Recommended Services</h3>
                        <div className="mt-4 space-y-4">
                            {state.data.identifiedServices.map((service, index) => (
                                <Card key={index} className="bg-background">
                                    <CardHeader>
                                        <CardTitle className="text-lg">{service.serviceName}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{service.explanation}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <Card className="bg-background">
                        <CardHeader>
                            <CardTitle className="text-lg">Overall Recommendation</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-muted-foreground">{state.data.overallRecommendation}</p>
                        </CardContent>
                    </Card>

                    <Alert>
                        <Check className="h-4 w-4" />
                        <AlertTitle>Next Steps</AlertTitle>
                        <AlertDescription>
                            <p>{state.data.nextSteps}</p>
                            <Button asChild className="mt-4">
                                <Link href="/contact">Request Support</Link>
                            </Button>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        )}
        {!state.success && state.message && (
             <Alert variant="destructive">
                <ServerCrash className="h-4 w-4" />
                <AlertTitle>Analysis Failed</AlertTitle>
                <AlertDescription>
                    {state.message}
                </AlertDescription>
            </Alert>
        )}
      </div>
    </div>
  );
}

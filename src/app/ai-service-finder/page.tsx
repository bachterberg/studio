import type { Metadata } from 'next';
import { FinderClient } from './finder-client';

export const metadata: Metadata = {
  title: 'AI Service Finder',
  description: 'Use our AI-powered tool to analyze your project needs and get instant recommendations for the most relevant Level 3 Industrial services.',
};

export default function AIServiceFinderPage() {
  return (
    <div>
      <header className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            AI-Powered Service Finder
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Describe your industrial project, problem, or needs below. Our AI assistant will analyze your request and recommend the most relevant Level 3 Industrial services to solve your challenge.
          </p>
        </div>
      </header>
      <main className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
                <FinderClient />
            </div>
        </div>
      </main>
    </div>
  );
}

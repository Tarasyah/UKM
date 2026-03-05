import ResultsComponent from '@/components/results-component';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function ResultsSkeleton() {
  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-8">
      <Skeleton className="h-12 w-1/2 mx-auto" />
      <Skeleton className="h-8 w-3/4 mx-auto" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[200px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-10 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <ResultsComponent />
    </Suspense>
  );
}

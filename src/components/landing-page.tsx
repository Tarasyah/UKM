import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-foreground/90 sm:text-4xl md:text-5xl font-headline">
          Temukan <span className="text-primary">bakatmu</span> di Kampus
        </h2>
        <p className="mt-6 text-sm leading-7 sm:text-lg sm:leading-8 text-muted-foreground">
          Bingung milih UKM (Unit Kegiatan Mahasiswa)? Ikuti kuis singkat dan seru ini untuk menemukan organisasi terbaik yang sesuai dengan minat dan kepribadianmu.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg" className="shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow">
            <Link href="/quiz">
              Mulai Kuis
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

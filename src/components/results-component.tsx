'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { getRecommendations, type Recommendation } from '@/lib/matcher';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Award, RefreshCw, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function ResultsComponent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tagsParam = searchParams.get('tags');

  const recommendations = useMemo(() => {
    if (!tagsParam) return [];
    const userTags = tagsParam.split(',');
    return getRecommendations(userTags);
  }, [tagsParam]);

  if (recommendations.length === 0) {
    return (
      <div className="text-center py-12 sm:py-20 px-4 max-w-2xl mx-auto">
         <AlertTriangle className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Tidak Ditemukan Rekomendasi yang Kuat</h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          Berdasarkan jawabanmu, kami tidak dapat menemukan yang benar-benar cocok. Minatmu unik! Coba ikuti kuis lagi, mungkin dengan memilih opsi yang berbeda untuk menjelajahi lebih banyak kemungkinan.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href="/quiz">
              <RefreshCw className="mr-2 h-4 w-4" />
              Ulangi Kuis
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-sm sm:text-base font-semibold text-primary tracking-wide uppercase">Hasil Kamu</h2>
        <p className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground font-headline">Ini Rekomendasi Terbaik Untukmu</p>
        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-muted-foreground">
          Berdasarkan jawaban kuis-mu, organisasi ini sepertinya paling cocok untukmu!
        </p>
      </div>

      <div className="mt-12 flex justify-center">
        {recommendations.map((rec, index) => (
          <Card key={rec.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 w-full max-w-md">
            <div className="flex-shrink-0 relative">
              <Image 
                className="h-48 w-full object-cover" 
                src={rec.image.url}
                data-ai-hint={rec.image.hint}
                width={600}
                height={400} 
                alt={rec.name}
              />
               {index === 0 && (
                <div className="absolute top-0 right-0 m-2">
                  <Badge className="bg-primary text-primary-foreground font-bold">
                    <Award className="w-4 h-4 mr-1" />
                    Paling Cocok
                  </Badge>
                </div>
              )}
            </div>
            <CardHeader className="flex-1">
              <div className="flex items-center gap-3">
                <rec.Icon className="w-8 h-8 text-primary" />
                <CardTitle className="text-xl sm:text-2xl font-headline">{rec.name}</CardTitle>
              </div>
              <CardDescription className="pt-2 text-sm sm:text-base">{rec.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-2">Kenapa ini cocok:</h3>
              <div className="flex flex-wrap gap-2">
                {rec.matchingTags.map(tag => (
                  <Badge key={tag} variant="secondary" className="capitalize">{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Button size="lg" variant="outline" onClick={() => router.push('/')}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Mulai Lagi
        </Button>
      </div>
    </div>
  );
}

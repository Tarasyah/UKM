'use client';

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { questions, type Question } from '@/lib/questions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Loader } from 'lucide-react';

export default function QuizComponent() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userTags, setUserTags] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion: Question | undefined = questions[currentQuestionIndex];
  const progressValue = (currentQuestionIndex / questions.length) * 100;

  const handleAnswer = useCallback((tags: string[]) => {
    if (isAnimating) return;

    setUserTags(prevTags => [...prevTags, ...tags]);

    if (currentQuestionIndex < questions.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
        setIsAnimating(false);
      }, 300);
    } else {
      setIsCompleted(true);
      const finalTags = [...userTags, ...tags];
       // No timeout, navigate directly for faster results
       router.push(`/results?tags=${finalTags.join(',')}`);
    }
  }, [isAnimating, currentQuestionIndex, router, userTags]);
  
  const cardContent = useMemo(() => {
    if (isCompleted) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-8 gap-4">
                <Loader className="h-12 w-12 text-primary animate-spin" />
                <h2 className="text-lg sm:text-xl font-semibold font-headline">Kuis Selesai!</h2>
                <p className="text-base sm:text-lg text-muted-foreground">Menganalisis jawabanmu...</p>
            </div>
        );
    }
    if (!currentQuestion) return null;

    return (
        <>
            <CardHeader>
                <CardDescription className="text-sm">Pertanyaan {currentQuestion.id} dari {questions.length}</CardDescription>
                <CardTitle className="text-lg sm:text-xl font-headline">{currentQuestion.text}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option, index) => (
                        <Button
                            key={index}
                            variant="outline"
                            size="lg"
                            className="h-auto py-3 sm:py-4 text-sm sm:text-base justify-start text-left whitespace-normal hover:bg-primary/10 hover:border-primary transition-all duration-200 text-foreground hover:text-foreground"
                            onClick={() => handleAnswer(option.tags)}
                        >
                            {option.text}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </>
    )

  }, [isCompleted, currentQuestion, handleAnswer]);


  return (
    <div className="w-full max-w-4xl space-y-8">
      <div className="space-y-2">
        <Progress value={isCompleted ? 100 : progressValue} className="w-full h-2" />
      </div>
      <Card 
        className={cn(
          'w-full bg-card/80 backdrop-blur-sm border-border/60 shadow-lg shadow-primary/5 transition-all duration-300 transform',
          isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        )}
      >
        {cardContent}
      </Card>
    </div>
  );
}

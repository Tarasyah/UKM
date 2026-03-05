'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { questions, type Question } from '@/lib/questions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { CheckCircle } from 'lucide-react';

export default function QuizComponent() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userTags, setUserTags] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion: Question | undefined = questions[currentQuestionIndex];
  const progressValue = (currentQuestionIndex / questions.length) * 100;

  const handleAnswer = (tags: string[]) => {
    if (isAnimating) return;

    setIsAnimating(true);
    setUserTags(prevTags => [...prevTags, ...tags]);

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      } else {
        setIsCompleted(true);
        const finalTags = [...userTags, ...tags];
        setTimeout(() => {
           router.push(`/results?tags=${finalTags.join(',')}`);
        }, 500);
      }
      setIsAnimating(false);
    }, 500);
  };
  
  const cardContent = useMemo(() => {
    if (isCompleted) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-8 gap-4">
                <CheckCircle className="h-16 w-16 text-green-500 animate-pulse" />
                <h2 className="text-2xl font-semibold font-headline">Kuis Selesai!</h2>
                <p className="text-muted-foreground">Sedang menghitung hasilmu...</p>
            </div>
        );
    }
    if (!currentQuestion) return null;

    return (
        <>
            <CardHeader>
                <CardDescription>Pertanyaan {currentQuestion.id} dari {questions.length}</CardDescription>
                <CardTitle className="text-2xl font-headline">{currentQuestion.text}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option, index) => (
                        <Button
                            key={index}
                            variant="outline"
                            size="lg"
                            className="h-auto py-4 justify-start text-left whitespace-normal hover:bg-primary/10 hover:border-primary transition-all duration-300"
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
        <Progress value={isCompleted ? 100 : progressValue} className="w-full h-3" />
      </div>
      <Card 
        className={cn(
          'w-full shadow-2xl shadow-primary/10 transition-all duration-500 transform',
          isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100',
          'data-[completed=true]:animate-pulse'
        )}
        data-completed={isCompleted}
      >
        {cardContent}
      </Card>
    </div>
  );
}

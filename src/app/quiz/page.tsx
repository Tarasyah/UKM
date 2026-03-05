import QuizComponent from '@/components/quiz-component';

export default function QuizPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-140px)] w-full p-4 sm:p-6 lg:p-8">
      <QuizComponent />
    </div>
  );
}

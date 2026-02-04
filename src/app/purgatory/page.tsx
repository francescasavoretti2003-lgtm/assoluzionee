'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAppContext } from '@/hooks/use-app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const mockParticipants = [
  { id: 1, name: 'Alex', photo: PlaceHolderImages.find(p => p.id === 'mock-user-1')?.imageUrl, fault: { en: 'Changes their smartphone every year.', it: 'Cambia il suo smartphone ogni anno.' } },
  { id: 2, name: 'Jules', photo: PlaceHolderImages.find(p => p.id === 'mock-user-2')?.imageUrl, fault: { en: 'Keeps over 50 tabs open at all times.', it: 'Mantiene oltre 50 schede aperte in ogni momento.' } },
  { id: 3, name: 'Sam', photo: PlaceHolderImages.find(p => p.id === 'mock-user-3')?.imageUrl, fault: { en: 'Believes technology will solve the climate crisis.', it: 'Crede che la tecnologia risolverà la crisi climatica.' } },
  { id: 4, name: 'Casey', photo: PlaceHolderImages.find(p => p.id === 'mock-user-4')?.imageUrl, fault: { en: 'Uses food delivery services daily.', it: 'Usa servizi di consegna cibo quotidianamente.' } },
  { id: 5, name: 'Morgan', photo: PlaceHolderImages.find(p => p.id === 'mock-user-5')?.imageUrl, fault: { en: 'Has 3 unused chargers in a drawer.', it: 'Ha 3 caricatori inutilizzati in un cassetto.' } },
].filter(p => p.photo); // Ensure we only use participants with photos

export default function PurgatoryPage() {
  const router = useRouter();
  const { profile, language, totalScore, setAiResponse, aiResponse, answers } = useAppContext(); // Simplified to add points, not a real leaderboard
  const [step, setStep] = useState(0); // 0 = tribunal, 1 = your fault, 2 = final message
  const [tribunalIndex, setTribunalIndex] = useState(0);
  const [judgement, setJudgement] = useState<'guilty' | 'not_guilty' | null>(null);

  useEffect(() => {
    if (!profile) router.push('/');
  }, [profile, router]);

  const isEnglish = language === 'en';
  
  const handleJudgement = (verdict: 'guilty' | 'not_guilty') => {
    setJudgement(verdict);
    // In a real app, this would update a database
    // Here we just simulate a delay and move to the next
    setTimeout(() => {
      if (tribunalIndex < mockParticipants.length -1 && tribunalIndex < 2) { // Judge 3 people
        setTribunalIndex(tribunalIndex + 1);
        setJudgement(null);
      } else {
        setStep(1); // Move to revealing user's fault
      }
    }, 1500);
  };
  
  const getBiggestFault = () => {
    if (aiResponse?.summary) return aiResponse.summary;

    const sortedAnswers = Object.values(answers).sort((a, b) => b.score - a.score);
    if(sortedAnswers.length > 0) {
      return isEnglish ? `Your biggest impact comes from: ${sortedAnswers[0].questionText}` : `Il tuo impatto maggiore deriva da: ${sortedAnswers[0].questionText}`;
    }
    return isEnglish ? "Your complicity is perfectly distributed." : "La tua complicità è perfettamente distribuita.";
  };

  const currentParticipant = mockParticipants[tribunalIndex];

  if (!profile) return null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center bg-card/30 border-border/50 backdrop-blur-sm">
        <CardContent className="p-6">
          {step === 0 && currentParticipant && (
            <motion.div key={tribunalIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-bold mb-4 glitch">{isEnglish ? 'The Tribunal' : 'Il Tribunale'}</h2>
              <Image
                src={currentParticipant.photo!}
                alt={currentParticipant.name}
                width={128}
                height={128}
                className="w-32 h-32 rounded-full mx-auto mb-4 border-2 border-border"
                data-ai-hint="person portrait"
              />
              <p className="text-lg font-bold">{currentParticipant.name}</p>
              <p className="text-muted-foreground font-code text-xl my-4">
                "{currentParticipant.fault[language]}"
              </p>
              <div className="flex justify-center gap-4 mt-6">
                <Button variant="destructive" onClick={() => handleJudgement('guilty')} disabled={!!judgement}>
                    {isEnglish ? 'GUILTY' : 'COLPEVOLE'}
                </Button>
                <Button variant="secondary" onClick={() => handleJudgement('not_guilty')} disabled={!!judgement}>
                    {isEnglish ? 'NOT GUILTY' : 'NON COLPEVOLE'}
                </Button>
              </div>
              {judgement && <p className="mt-4 text-accent animate-pulse">{isEnglish ? 'Judgement cast.' : 'Giudizio emesso.'}</p>}
            </motion.div>
          )}

          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="text-lg mb-4">
                {profile.name}, {isEnglish ? 'according to this app, your greatest fault is:' : 'la tua colpa più grande secondo questa app è:'}
              </p>
              <p className="text-2xl text-accent font-code font-bold my-6">
                {getBiggestFault()}
              </p>
              <Button onClick={() => setStep(2)}>{isEnglish ? 'Continue' : 'Continua'}</Button>
            </motion.div>
          )}

          {step === 2 && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <p className="text-2xl text-accent font-bold">
                    {isEnglish ? "No absolution available." : "Non c'è assoluzione disponibile."}
                </p>
                <p className="text-muted-foreground">
                    {isEnglish ? "No purgatory long enough. No digital paradise. There is only the loop." : "Non c'è purgatorio abbastanza lungo. Non c'è paradiso digitale. C'è solo il loop."}
                </p>
                <p className="text-muted-foreground">
                    {isEnglish ? "You will go back to scrolling. You will go back to buying. You will go back to forgetting." : "Tornerai a scrollare. Tornerai a comprare. Tornerai a dimenticare."}
                </p>
                <p className="text-xl font-bold">
                    {isEnglish ? "And tomorrow, you will be guilty again." : "E domani, sarai colpevole di nuovo."}
                </p>
                <p className="text-3xl font-bold glitch">
                    {isEnglish ? "Welcome to the cyclical hell." : "Benvenuto all'inferno ciclico."}
                </p>
                <Button onClick={() => router.push('/finale')} className="w-full mt-4">{isEnglish ? "There is no escape" : "Non c'è uscita"}</Button>
             </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

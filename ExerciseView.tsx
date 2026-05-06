/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lesson, ExerciseType } from './types';
import { X, Trophy, AlertCircle, CheckCircle2, UserCircle2, Star } from 'lucide-react';

interface ExerciseViewProps {
  lesson: Lesson;
  onBack: () => void;
}

export default function ExerciseView({ lesson, onBack }: ExerciseViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gorScore, setGorScore] = useState(0);
  const [gayaneScore, setGayaneScore] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState<'gor' | 'gayane'>('gor');
  const [isGameOver, setIsGameOver] = useState(false);

  const currentExercise = lesson.exercises[currentIndex];
  const isLast = currentIndex === lesson.exercises.length - 1;

  const handleNext = () => {
    if (isLast) {
      setIsGameOver(true);
    } else {
      setCurrentIndex(prev => prev + 1);
      setCurrentPlayer(prev => prev === 'gor' ? 'gayane' : 'gor');
      setSelectedOption(null);
      setIsCorrect(null);
      setShowResult(false);
    }
  };

  const checkAnswer = (option: string) => {
    if (showResult) return;
    setSelectedOption(option);
    const isRight = option === currentExercise.answer;
    setIsCorrect(isRight);
    setShowResult(true);
    
    if (isRight) {
      if (currentPlayer === 'gor') setGorScore(s => s + 1);
      else setGayaneScore(s => s + 1);
    }

    setTimeout(() => {
      handleNext();
    }, 1500);
  };

  if (isGameOver) {
    const winner = gorScore > gayaneScore ? 'ԳՈՌԸ' : gayaneScore > gorScore ? 'ԳԱՅԱՆԵՆ' : 'ՈՉ ՈՔ';
    const winnerColor = gorScore > gayaneScore ? 'bg-game-blue' : gayaneScore > gorScore ? 'bg-game-pink' : 'bg-game-yellow';

    return (
      <div className="text-center space-y-8 py-12">
        <motion.div 
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          className={`w-40 h-40 ${winnerColor} rounded-full flex items-center justify-center mx-auto shadow-[0_20px_0_0_rgba(0,0,0,0.1)]`}
        >
          <Trophy className="w-20 h-20 text-white" />
        </motion.div>
        
        <div className="space-y-4">
          <h2 className="text-6xl font-black italic uppercase leading-none text-white drop-shadow-lg">
            {winner === 'ՈՉ ՈՔ' ? 'ՈՉ-ՈՔ' : `${winner} ՀԱՂԹԵՑ!`}
          </h2>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className="w-10 h-10 text-game-yellow fill-current animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <div className="card-bounce p-6">
            <p className="text-game-blue font-black uppercase text-xs">ԳՈՌ</p>
            <div className="text-5xl font-black text-slate-800">{gorScore}</div>
          </div>
          <div className="card-bounce p-6">
            <p className="text-game-pink font-black uppercase text-xs">ԳԱՅԱՆԵ</p>
            <div className="text-5xl font-black text-slate-800">{gayaneScore}</div>
          </div>
        </div>

        <button onClick={onBack} className="btn-primary w-full max-w-sm">
          ՀԵՏ ԴԵՊԻ ՄԵՆՅՈՒ
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="bg-white/10 p-3 rounded-2xl hover:bg-white/20 transition-colors">
          <X className="w-8 h-8" />
        </button>
        
        <div className="flex gap-4">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${currentPlayer === 'gor' ? 'bg-game-blue scale-110 shadow-lg' : 'bg-white/20 opacity-50'}`}>
            <UserCircle2 className="w-5 h-5 text-white" />
            <span className="font-black text-white">ԳՈՌ: {gorScore}</span>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${currentPlayer === 'gayane' ? 'bg-game-pink scale-110 shadow-lg' : 'bg-white/20 opacity-50'}`}>
            <UserCircle2 className="w-5 h-5 text-white" />
            <span className="font-black text-white">ԳԱՅԱՆԵ: {gayaneScore}</span>
          </div>
        </div>

        <div className="bg-game-yellow text-game-orange px-6 py-2 rounded-full font-black shadow-xl">
          {currentIndex + 1} / {lesson.exercises.length}
        </div>
      </div>

      <div className="relative">
        <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-8 py-2 rounded-full font-black text-white uppercase tracking-widest z-20 shadow-xl ${currentPlayer === 'gor' ? 'bg-game-blue' : 'bg-game-pink'}`}>
          {currentPlayer === 'gor' ? 'ԳՈՌԻ ՀԵՐԹՆ Է' : 'ԳԱՅԱՆԵԻ ՀԵՐԹՆ Է'}
        </div>
        
        <div className="absolute top-0 left-0 w-full h-full bg-black/5 -rotate-1 rounded-[48px]" />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20, rotate: 1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -20, rotate: -1 }}
            className="card-bounce p-10 md:p-14 relative z-10"
          >
            <div className="text-center space-y-8">
              <div className="space-y-2">
                <span className="bg-game-pink/10 text-game-pink px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  {currentExercise.type === ExerciseType.MULTIPLE_CHOICE ? 'Խոնարհում' : 'Իմաստը'}
                </span>
                <h3 className="text-4xl md:text-5xl font-black leading-tight text-slate-800 uppercase italic">
                  {currentExercise.question}
                </h3>
                <p className="text-slate-400 text-xl font-bold italic">
                  {currentExercise.translation}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {currentExercise.options?.map((opt) => (
                  <button
                    key={opt}
                    disabled={showResult}
                    onClick={() => checkAnswer(opt)}
                    className={`p-6 rounded-3xl border-4 text-2xl font-black transition-all text-left flex items-center justify-between group transform active:scale-[0.98] ${
                      selectedOption === opt
                        ? isCorrect 
                          ? 'border-game-green bg-game-green/10 text-game-green'
                          : 'border-game-pink bg-game-pink/10 text-game-pink'
                        : 'border-slate-100 bg-slate-50 hover:border-game-orange/30 text-slate-700'
                    }`}
                  >
                    <span>{opt}</span>
                    {selectedOption === opt && (
                      isCorrect ? <CheckCircle2 className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="h-4 bg-white/20 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(currentIndex / 10) * 100}%` }}
          className="h-full bg-game-yellow"
        />
      </div>
    </div>
  );
}

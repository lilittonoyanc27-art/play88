/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ExerciseView from './ExerciseView';
import LlevarConjugation from './LlevarConjugation';
import { LLEVAR_LESSON } from './lessons';
import { Trophy, Gamepad2, UserCircle2 } from 'lucide-react';

type Screen = 'menu' | 'learn' | 'game';

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [activePlayer, setActivePlayer] = useState<'gor' | 'gayane' | null>(null);

  const startCompetition = () => {
    setScreen('learn');
  };

  return (
    <div className="min-h-screen w-full selection:bg-game-pink/30">
      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <AnimatePresence mode="wait">
          {screen === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <header className="text-center space-y-4">
                <motion.div 
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="inline-block p-4 bg-game-yellow rounded-3xl shadow-xl"
                >
                  <Trophy className="w-12 h-12 text-game-orange" />
                </motion.div>
                <h1 className="text-6xl md:text-8xl font-black font-display tracking-tight text-white uppercase italic leading-none drop-shadow-2xl">
                  ԳՈՌ vs ԳԱՅԱՆԵ
                </h1>
                <p className="text-game-yellow text-2xl font-bold uppercase tracking-widest">
                  ՄԵԾ ՄՐՑԱՇԱՐ • LLEVAR ԲԱՅԸ
                </p>
              </header>

              <div className="max-w-2xl mx-auto space-y-8">
                <div className="grid grid-cols-2 gap-4">
                   <div className="card-bounce p-6 text-center space-y-4">
                      <div className="w-16 h-16 bg-game-blue rounded-full mx-auto flex items-center justify-center">
                        <UserCircle2 className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-black text-game-blue">ԳՈՌ</h3>
                   </div>
                   <div className="card-bounce p-6 text-center space-y-4">
                      <div className="w-16 h-16 bg-game-pink rounded-full mx-auto flex items-center justify-center">
                        <UserCircle2 className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-black text-game-pink">ԳԱՅԱՆԵ</h3>
                   </div>
                </div>

                <button 
                  onClick={startCompetition}
                  className="w-full btn-primary py-8 text-3xl flex items-center justify-center gap-4 group"
                >
                  <Gamepad2 className="w-10 h-10 group-hover:rotate-12 transition-transform" />
                  ՍԿՍԵԼ ՄՐՑՈՒՅԹԸ
                </button>
              </div>
            </motion.div>
          )}

          {screen === 'learn' && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <LlevarConjugation onStart={() => setScreen('game')} />
            </motion.div>
          )}

          {screen === 'game' && (
            <motion.div
              key="game"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
            >
              <ExerciseView 
                lesson={LLEVAR_LESSON} 
                onBack={() => setScreen('menu')} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}


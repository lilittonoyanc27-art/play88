/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight } from 'lucide-react';

interface LlevarConjugationProps {
  onStart: () => void;
}

export default function LlevarConjugation({ onStart }: LlevarConjugationProps) {
  const forms = [
    { person: 'Yo', form: 'Llevo', meaning: 'Ես կրում եմ' },
    { person: 'Tú', form: 'Llevas', meaning: 'Դու կրում ես' },
    { person: 'Usted', form: 'Lleva', meaning: 'Դուք (հարգ.) կրում եք' },
    { person: 'Él/Ella', form: 'Lleva', meaning: 'Նա կրում է' },
    { person: 'Nosotros', form: 'Llevamos', meaning: 'Մենք կրում ենք' },
    { person: 'Vosotros', form: 'Lleváis', meaning: 'Դուք կրում եք' },
    { person: 'Ustedes', form: 'Llevan', meaning: 'Դուք (հարգ.) կրում եք' },
    { person: 'Ellos/Ellas', form: 'Llevan', meaning: 'Նրանք կրում են' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black text-white uppercase tracking-tight">
          LLEVAR բայի խոնարհումը
        </h2>
        <p className="text-game-yellow text-2xl font-medium italic">
          Սովորիր այս բայը նախքան մրցույթը սկսելը!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {forms.map((item, idx) => (
          <motion.div
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={item.person}
            className="card-bounce p-6 flex items-center justify-between group"
          >
            <div>
              <span className="text-game-pink font-black text-xl block uppercase">{item.person}</span>
              <span className="text-4xl font-black text-slate-800 tracking-tight">{item.form}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 text-sm font-bold uppercase block italic">Հայերեն</span>
              <span className="text-game-orange font-bold text-lg">{item.meaning}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="pt-8 text-center">
        <button 
          onClick={onStart}
          className="btn-game bg-game-green text-white hover:bg-game-green/90 inline-flex items-center gap-4"
        >
          ՍԿՍԵԼ ԽԱՂԸ <Play className="w-8 h-8 fill-current" />
        </button>
      </div>
    </div>
  );
}

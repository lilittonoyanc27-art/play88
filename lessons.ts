/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Lesson, ExerciseType } from './types';

export const LLEVAR_LESSON: Lesson = {
  id: 'llevar-mastery',
  title: 'LLEVAR Բայի Գաղտնիքները',
  description: 'Իմացիր LLEVAR բայի բոլոր նշանակությունները՝ կրել, տանել, վերցնել:',
  progress: 0,
  exercises: [
    { id: 'l1', type: ExerciseType.MULTIPLE_CHOICE, question: 'Yo ___ una camiseta roja.', options: ['llevo', 'llevas', 'lleva'], answer: 'llevo', translation: 'Ես կրում եմ (հագնում եմ) կարմիր շապիկ:' },
    { id: 'l2', type: ExerciseType.MULTIPLE_CHOICE, question: '¿Qué ___ tú en la mochila?', options: ['llevas', 'llevo', 'llevan'], answer: 'llevas', translation: 'Ի՞նչ ես դու տանում (կրում) պայուսակիդ մեջ:' },
    { id: 'l3', type: ExerciseType.MULTIPLE_CHOICE, question: 'Él ___ a su perro al parque.', options: ['lleva', 'llevamos', 'llevo'], answer: 'lleva', translation: 'Նա տանում է իր շանը այգի:' },
    { id: 'l4', type: ExerciseType.MULTIPLE_CHOICE, question: 'Nosotros ___ gafas de sol.', options: ['llevamos', 'llevan', 'llevas'], answer: 'llevamos', translation: 'Մենք կրում ենք (դնում ենք) արևային ակնոցներ:' },
    { id: 'l5', type: ExerciseType.MULTIPLE_CHOICE, question: 'Ellos ___ las maletas al hotel.', options: ['llevan', 'lleva', 'llevamos'], answer: 'llevan', translation: 'Նրանք տանում են ճամպրուկները հյուրանոց:' },
    { id: 'l6', type: ExerciseType.GUESS_MEANING, question: '"Llevar una chaqueta"', options: ['Հագնել բաճկոն', 'Գնել բաճկոն', 'Տեսնել բաճկոն'], answer: 'Հագնել բաճկոն', translation: 'Կրել / Հագած լինել' },
    { id: 'l7', type: ExerciseType.GUESS_MEANING, question: '"Llevar a un amigo a casa"', options: ['Ընկերոջը տուն տանել', 'Ընկերոջը հյուր գալ', 'Ընկերոջը զանգել'], answer: 'Ընկերոջը տուն տանել', translation: 'Տանել / Ուղեկցել' },
    { id: 'l8', type: ExerciseType.GUESS_MEANING, question: '"Llevar las llaves en el bolsillo"', options: ['Բանալիները գրպանում կրել', 'Բանալիները կորցնել', 'Բանալիները գտնել'], answer: 'Բանալիները գրպանում կրել', translation: 'Ունենալ / Կրել հետը' },
    { id: 'l9', type: ExerciseType.GUESS_MEANING, question: '"¿Me llevas al aeropuerto?"', options: ['Ինձ կտանե՞ս օդանավակայան', 'Ինձ կտեսնե՞ս օդանավակայանում', 'Ինձ կբերե՞ս օդանավակայան'], answer: 'Ինձ կտանե՞ս օդանավակայան', translation: 'Տանել (մեքենայով)' },
    { id: 'l10', type: ExerciseType.GUESS_MEANING, question: '"Ella lleva el pelo largo"', options: ['Նա երկար մազեր ունի (կրում է)', 'Նա մազերը կտրում է', 'Նա մազերը ներկում է'], answer: 'Նա երկար մազեր ունի (կրում է)', translation: 'Ունենալ (արտաքինի մասին)' },
  ]
};

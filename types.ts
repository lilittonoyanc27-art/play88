/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum GameMode {
  LEARN = 'learn',
  COMPETE = 'compete'
}

export enum ExerciseType {
  MULTIPLE_CHOICE = 'multiple_choice',
  GUESS_MEANING = 'guess_meaning'
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  options?: string[];
  answer?: string;
  theoryText?: string;
  translation?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  exercises: Exercise[];
  progress: number;
}

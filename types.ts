
import React from 'react';

export interface Game {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export type SudokuGrid = (number | null)[][];

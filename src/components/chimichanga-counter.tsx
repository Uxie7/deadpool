"use client";

import { useEffect, useState } from 'react';
import { Utensils } from 'lucide-react';

export function ChimichangaCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    // Generate a random number only on the client side
    setCount(Math.floor(Math.random() * 100) + 1);
  }, []);

  return (
    <div className="flex items-center justify-center gap-4 rounded-lg border-2 border-primary/50 bg-background/50 p-4 shadow-lg">
      <Utensils className="h-8 w-8 text-primary" />
      <div className="text-center">
        <p className="font-headline text-lg font-bold text-foreground">
          Chimichangas Eaten Today
        </p>
        <p className="font-headline text-3xl font-bold text-primary">
          {count !== null ? count.toLocaleString() : '...'}
        </p>
      </div>
    </div>
  );
}

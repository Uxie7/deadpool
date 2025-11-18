"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function WolverineEasterEgg({ children }: { children: React.ReactNode }) {
  const [input, setInput] = useState("");
  const [isTriggered, setIsTriggered] = useState(false);
  
  const explosionImage = PlaceHolderImages.find(p => p.id === "explosion-gif");

  useEffect(() => {
    const target = "WOLVERINE";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isTriggered) return;

      const newInput = (input + event.key).slice(-target.length);
      setInput(newInput);

      if (newInput.toUpperCase() === target) {
        setIsTriggered(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [input, isTriggered]);

  if (isTriggered) {
    return (
      <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8 bg-black p-4 text-center">
        {explosionImage && (
          <div className="relative h-64 w-64">
            <Image
              src={explosionImage.imageUrl}
              alt={explosionImage.description}
              width={256}
              height={256}
              data-ai-hint={explosionImage.imageHint}
              className="animate-boom opacity-0"
            />
          </div>
        )}
        <div className="animate-bubble-pop opacity-0" style={{ animationDelay: '0.5s'}}>
          <h1 className="font-headline text-6xl font-bold text-primary">
            HE'S NOT HERE.
          </h1>
          <p className="mt-4 text-xl text-primary-foreground">
            Seriously, stop bringing him up. This is MY portfolio.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="comic-button-primary mt-8 px-8 py-3 text-lg"
          >
            Fine, Reload...
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

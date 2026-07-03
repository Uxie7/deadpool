"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";

const taglines = [
  "Hi, I’m Deadpool. Your friendly neighborhood menace.",
  "Hire me. I kill people. And also boredom.",
  "Warning: This site contains trace amounts of professionalism.",
];

const comments = [
  "Are you looking at me?",
  "Yeah, I'm this handsome in person.",
  "Did I leave the stove on?",
  "Chimichanga time!",
  "Shhh... this is the good part.",
];

export function Hero() {
  const [currentTagline, setCurrentTagline] = useState(taglines[0]);
  const [currentComment, setCurrentComment] = useState(comments[0]);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);

    const taglineInterval = setInterval(() => {
      setCurrentTagline(taglines[Math.floor(Math.random() * taglines.length)]);
    }, 4000);

    const commentInterval = setInterval(() => {
      setCurrentComment(comments[Math.floor(Math.random() * comments.length)]);
    }, 3000);

    return () => {
      clearInterval(taglineInterval);
      clearInterval(commentInterval);
    };
  }, []);

  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-pose");

  const handleButtonClick = () => {
    toast({
      title: "Hey, Listen!",
      description: "I told you not to click it. What's wrong with you? Do you just not listen?",
      variant: "destructive",
    });
  };

  return (
    <section className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-black">
      {heroImage && (
        <div className="absolute inset-0">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-60 grayscale-[0.2]"
            priority
            data-ai-hint={heroImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
        </div>
      )}
      
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        
        {/* Speech Bubble */}
        <div className="absolute top-[15%] left-[calc(50%+100px)] bubble-pop md:left-[calc(50%+200px)]">
          <div className="relative rounded-xl glossy-panel px-6 py-3 border-primary/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
            <p className="font-headline font-bold text-sm md:text-base text-primary uppercase tracking-tight">
              {isClient ? currentComment : '...'}
            </p>
            <div className="absolute -bottom-2 left-4 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-primary/50" />
          </div>
        </div>
        
        <h1 className="font-headline text-5xl font-black leading-tight drop-shadow-2xl md:text-8xl lg:text-9xl">
          <span className="shiny-text">ULTIMATE</span><br/>
          <span className="text-white">PORTFOLIO</span>
        </h1>
        
        <p className="mt-8 max-w-2xl text-lg font-medium tracking-wide text-muted-foreground md:text-xl uppercase">
          {isClient ? currentTagline : '...'}
        </p>

        <button
          onClick={handleButtonClick}
          className="metallic-button mt-12 px-12 py-8 text-xl"
        >
          DO NOT CLICK
        </button>
      </div>
      
      <div className="absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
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
    <section className="relative h-[calc(100vh-4rem)] w-full overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        
        {/* Speech Bubble */}
        <div className="absolute top-[20%] left-[calc(50%+150px)] animate-bubble-pop">
          <div className="relative rounded-lg bg-primary p-4 text-primary-foreground shadow-lg">
            <p className="font-headline font-bold">{isClient ? currentComment : '...'}</p>
            <div className="absolute -bottom-2 left-4 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-primary" />
          </div>
        </div>
        
        <h1 className="font-headline text-5xl font-bold drop-shadow-[0_2px_2px_hsl(var(--primary))] md:text-7xl lg:text-8xl">
          Welcome to My Totally Professional Portfolio
        </h1>
        <p className="mt-4 max-w-2xl text-lg drop-shadow-md md:text-xl">
          {isClient ? currentTagline : '...'}
        </p>

        <Button
          onClick={handleButtonClick}
          className="comic-button-primary mt-8 px-8 py-6 text-lg"
          variant="destructive"
        >
          Do NOT Click This Button
        </Button>
      </div>
    </section>
  );
}

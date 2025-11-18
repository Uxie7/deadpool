import { ChimichangaCounter } from "@/components/chimichanga-counter";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Hire } from "@/components/sections/hire";
import { Overview } from "@/components/sections/overview";
import { Relationships } from "@/components/sections/relationships";
import { WolverineEasterEgg } from "@/components/wolverine-easter-egg";
import { Github } from "lucide-react";

export default function Home() {
  return (
    <WolverineEasterEgg>
      <div className="flex min-h-screen flex-col bg-background">
        <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/80 backdrop-blur">
          <div className="container flex h-16 items-center justify-between">
            <a href="#" className="font-headline text-2xl font-bold text-primary">
              MERC'S PORTFOLIO
            </a>
            <nav className="flex items-center gap-4">
              <a href="#overview" className="hidden text-sm font-medium transition-colors hover:text-primary sm:block">Overview</a>
              <a href="#gallery" className="hidden text-sm font-medium transition-colors hover:text-primary sm:block">Gallery</a>
              <a href="#relationships" className="hidden text-sm font-medium transition-colors hover:text-primary sm:block">Relationships</a>
              <a href="#hire" className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">HIRE ME</a>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <Hero />
          <Overview />
          <Gallery />
          <Relationships />
          <Hire />
        </main>
        
        <footer className="w-full border-t-2 border-primary bg-secondary">
          <div className="container flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
            <div className="text-center md:text-left">
              <p className="font-headline text-lg font-bold">Merc's Portfolio</p>
              <p className="text-sm text-muted-foreground">© 2024 - All rights reserved, or whatever. Don't sue me.</p>
            </div>
            <ChimichangaCounter />
          </div>
        </footer>
      </div>
    </WolverineEasterEgg>
  );
}

import { ChimichangaCounter } from "@/components/chimichanga-counter";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Hire } from "@/components/sections/hire";
import { Overview } from "@/components/sections/overview";
import { Relationships } from "@/components/sections/relationships";
import { WolverineEasterEgg } from "@/components/wolverine-easter-egg";

export default function Home() {
  return (
    <WolverineEasterEgg>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <header className="sticky top-0 z-50 w-full glossy-panel border-b border-white/5 backdrop-blur-xl">
          <div className="container flex h-16 items-center justify-between">
            <a href="#" className="font-headline text-2xl font-bold tracking-tighter text-primary drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">
              MERC'S PORTFOLIO
            </a>
            <nav className="flex items-center gap-6">
              <a href="#overview" className="hidden text-sm font-medium transition-colors hover:text-primary sm:block">Overview</a>
              <a href="#gallery" className="hidden text-sm font-medium transition-colors hover:text-primary sm:block">Gallery</a>
              <a href="#relationships" className="hidden text-sm font-medium transition-colors hover:text-primary sm:block">Relationships</a>
              <a href="#hire" className="metallic-button text-xs py-2 px-4">HIRE ME</a>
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
        
        <footer className="w-full border-t border-white/5 bg-black py-12">
          <div className="container flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="text-center md:text-left">
              <p className="font-headline text-xl font-bold shiny-text">Merc's Portfolio</p>
              <p className="mt-2 text-xs text-muted-foreground uppercase tracking-widest">© 2024 - Professional Badassery Inc.</p>
            </div>
            <ChimichangaCounter />
          </div>
        </footer>
      </div>
    </WolverineEasterEgg>
  );
}
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const identityInfo = [
  { label: "Real Name", value: "Classified. Ask Wolverine." },
  { label: "Occupation", value: "Mercenary / Menace / Fourth-Wall Breaker" },
  { label: "Skills", value: "Guns, swords, sarcasm" },
  { label: "Weakness", value: "Chimichangas (but also not a weakness)" },
  { label: "Powers", value: "Regeneration, immortality, emotional damage immunity" },
];

const stats = [
  { name: "Strength", value: 75, comment: "Enough to open a stubborn jar of pickles." },
  { name: "Speed", value: 85, comment: "Faster than your pizza delivery guy. Usually." },
  { name: "Healing Factor", value: 100, comment: "Basically immortal. Sucks for you, death." },
  { name: "Annoyance Level", value: 100, comment: "My one true superpower." },
  { name: "Breaking-the-fourth-wall", value: 100, comment: "What wall? I see you." },
];

const StatBar = ({ name, value, comment }: { name: string, value: number, comment: string }) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger className="w-full text-left">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <p className="font-headline font-bold text-sm uppercase tracking-widest text-white">{name}</p>
            <span className="text-primary font-bold text-xs">{value}%</span>
          </div>
          <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
            <div 
              className="h-full bg-primary shadow-[0_0_10px_rgba(239,68,68,0.5)] transition-all duration-1000" 
              style={{ width: `${value}%` }}
            />
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent className="bg-primary text-white font-bold border-none shadow-xl">
        <p>{comment}</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

export function Overview() {
  return (
    <section id="overview" className="w-full bg-black py-24 md:py-32">
      <div className="container grid grid-cols-1 gap-16 md:grid-cols-2">
        <div className="space-y-6">
          <h2 className="font-headline text-4xl font-black mb-8 shiny-text uppercase italic">Identity</h2>
          {identityInfo.map((item) => (
            <div key={item.label} className="glossy-panel rounded-xl p-6 transition-transform hover:translate-x-2">
              <h3 className="font-headline text-xs font-bold text-primary uppercase tracking-[0.2em] mb-2">{item.label}</h3>
              <p className="font-body text-lg text-white font-medium">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="glossy-panel rounded-2xl p-8 md:p-12">
          <h2 className="mb-12 font-headline text-4xl font-black shiny-text uppercase italic text-center">Power Stats</h2>
          <div className="space-y-2">
            {stats.map(stat => <StatBar key={stat.name} {...stat} />)}
          </div>
          <p className="mt-8 text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Hover for professional tactical analysis
          </p>
        </div>
      </div>
    </section>
  );
}
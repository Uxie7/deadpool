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
        <div className="mb-4">
          <p className="mb-2 font-headline font-semibold">{name}</p>
          <Progress value={value} className="h-6 border-2 border-primary/50" />
        </div>
      </TooltipTrigger>
      <TooltipContent className="border-black bg-primary text-primary-foreground shadow-lg">
        <p>{comment}</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

export function Overview() {
  return (
    <section id="overview" className="w-full bg-secondary py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-8">
          {identityInfo.map((item) => (
            <Card key={item.label} className="border-2 border-primary/20 bg-background/50 shadow-[8px_8px_0px_hsl(var(--primary))]">
              <CardHeader>
                <CardTitle className="font-headline text-primary">{item.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-body text-lg">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-lg border-2 border-primary/20 bg-background/50 p-8 shadow-[8px_8px_0px_hsl(var(--primary))]">
          <h2 className="mb-8 font-headline text-4xl font-bold text-primary">Stats</h2>
          {stats.map(stat => <StatBar key={stat.name} {...stat} />)}
          <p className="mt-4 text-center text-sm text-muted-foreground">Hover over the stats for my expert analysis.</p>
        </div>
      </div>
    </section>
  );
}

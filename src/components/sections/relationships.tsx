"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const relationships = [
  { name: "Wolverine", roast: "Frenemy. Loves me, hates me, can't get rid of me.", id: "wolverine-avatar", position: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
  { name: "Spiderman", roast: "Bestie (in my head). He just doesn't know it yet.", id: "spiderman-avatar", position: "top-1/4 right-0 translate-x-1/2 -translate-y-1/2" },
  { name: "Cable", roast: "Dad??? So grumpy. Needs a hobby.", id: "cable-avatar", position: "top-3/4 right-0 translate-x-1/2 -translate-y-1/2" },
  { name: "Vanessa", roast: "Love of my life. Don't tell her I put her on this thing.", id: "vanessa-avatar", position: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { name: "Colossus", roast: "Moral compass I didn't ask for. Shiny though.", id: "colossus-avatar", position: "top-3/4 left-0 -translate-x-1/2 -translate-y-1/2" },
];

const deadpoolAvatar = PlaceHolderImages.find(p => p.id === "deadpool-avatar");

export function Relationships() {
  return (
    <section id="relationships" className="w-full bg-secondary py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-5xl font-bold text-primary">Relationship Map (But Snarky)</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">My social circle. It's... complicated. Hover to see my totally unbiased opinions.</p>
        </div>

        <div className="relative mx-auto h-[300px] w-[300px] md:h-[400px] md:w-[400px]">
          {/* Central Deadpool Avatar */}
          {deadpoolAvatar && (
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <Avatar className="h-28 w-28 border-4 border-primary md:h-36 md:w-36">
                <AvatarImage src={deadpoolAvatar.imageUrl} alt="Deadpool" data-ai-hint={deadpoolAvatar.imageHint} />
                <AvatarFallback>DP</AvatarFallback>
              </Avatar>
            </div>
          )}
          
          {/* Relationship Lines */}
          {relationships.map((rel) => (
             <div key={rel.name} className={`absolute ${rel.position} z-0 flex items-center justify-center`}>
                <div className="absolute left-1/2 top-1/2 h-[2px] w-[150px] origin-left -translate-y-1/2 rotate-0 bg-primary/50 [transform:var(--tw-transform)] md:w-[200px]" style={{ transform: `rotate(${Math.atan2(50 - parseFloat(rel.position.split(' ')[0].split('/')[0].replace('top-',''))*100, 50 - parseFloat(rel.position.split(' ')[1].split('/')[0].replace('left-',''))*100) * 180 / Math.PI + 180}deg)`}}></div>
            </div>
          ))}

          {/* Character Avatars */}
          <TooltipProvider>
            {relationships.map((rel) => {
              const charImage = PlaceHolderImages.find(p => p.id === rel.id);
              return (
                <Tooltip key={rel.name}>
                  <TooltipTrigger asChild>
                    <div className={`absolute ${rel.position} z-20`}>
                      <Avatar className="h-20 w-20 cursor-pointer border-4 border-primary/50 transition-transform hover:scale-110 md:h-24 md:w-24">
                        {charImage && <AvatarImage src={charImage.imageUrl} alt={rel.name} data-ai-hint={charImage.imageHint} />}
                        <AvatarFallback>{rel.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="border-black bg-primary text-primary-foreground shadow-lg">
                    <p className="font-bold">{rel.name}: <span className="font-normal">{rel.roast}</span></p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </TooltipProvider>
        </div>
      </div>
    </section>
  );
}

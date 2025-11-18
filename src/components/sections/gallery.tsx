"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";

const galleryCategories = [
  { id: "classic", name: "Classic Red Suit", hintPrefix: "classic" },
  { id: "xforce", name: "X-Force Grey Suit", hintPrefix: "xforce" },
  { id: "movie", name: "Movie Version", hintPrefix: "movie" },
  { id: "meme", name: "Goofy Meme Art", hintPrefix: "meme" },
];

const hoverComments = [
  "Look how cool I look here.",
  "10/10 pose. Would dramatic again.",
  "Is that my good side? They're all my good side.",
  "Someone should frame this.",
  "Perfection. No notes."
];

export function Gallery() {
  return (
    <section id="gallery" className="w-full bg-background py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-5xl font-bold text-primary">Art Gallery (Deadpool Style)</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">Feast your eyes on this masterpiece collection. It's all me, baby.</p>
        </div>

        <Tabs defaultValue="classic" className="w-full">
          <TabsList className="grid w-full grid-cols-2 border-2 border-primary/50 bg-background/50 p-1 shadow-md md:grid-cols-4">
            {galleryCategories.map((cat) => (
              <TabsTrigger key={cat.id} value={cat.id} className="font-headline data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-inner">
                {cat.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {galleryCategories.map((cat) => {
            const images = PlaceHolderImages.filter((img) => img.id.startsWith(cat.hintPrefix));
            return (
              <TabsContent key={cat.id} value={cat.id}>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {images.map((image, index) => (
                    <div key={image.id} className="group relative overflow-hidden rounded-lg border-2 border-primary/50 shadow-[4px_4px_0px_hsl(var(--primary))]">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={600}
                        height={800}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" />
                      <div className="absolute bottom-4 left-4 -translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                         <div className="relative rounded-md bg-primary p-2 text-sm text-primary-foreground shadow-lg">
                           <p className="font-headline font-bold">{hoverComments[index % hoverComments.length]}</p>
                           <div className="absolute -bottom-2 left-3 h-0 w-0 border-x-4 border-t-4 border-x-transparent border-t-primary" />
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}

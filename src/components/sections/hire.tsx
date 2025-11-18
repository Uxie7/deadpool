"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PartyPopper, ShieldCheck, Skull, Truck } from "lucide-react";

const hireSchema = z.object({
  target: z.string().min(2, "C'mon, at least 2 letters. Who are we talking about?"),
  reason: z.string().min(10, "Gotta give me a reason. 'Just because' is a good reason, but be more creative."),
  weapon: z.string({ required_error: "Pick a tool! Any tool." }),
});

const services = [
    { icon: <Skull className="h-8 w-8 text-primary"/>, title: "Assassination", description: "The classic. Messy or clean, your choice."},
    { icon: <ShieldCheck className="h-8 w-8 text-primary"/>, title: "Protection", description: "I'll be your very annoying, very effective bodyguard."},
    { icon: <Truck className="h-8 w-8 text-primary"/>, title: "Delivery (of pain)", description: "Special delivery! Someone's gonna sign for this with tears."},
    { icon: <PartyPopper className="h-8 w-8 text-primary"/>, title: "Birthday Party", description: "I make a mean balloon animal. And a mess."},
]

export function Hire() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const reactionGif = PlaceHolderImages.find(p => p.id === "reaction-gif");

  const form = useForm<z.infer<typeof hireSchema>>({
    resolver: zodResolver(hireSchema),
    defaultValues: {
      target: "",
      reason: "",
    },
  });

  function onSubmit(values: z.infer<typeof hireSchema>) {
    console.log("Hypothetically hiring Deadpool for:", values);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000); // Reset form after a while
  }

  return (
    <section id="hire" className="w-full bg-background py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-5xl font-bold text-primary">HIRE DEADPOOL</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Got a problem? Need someone... flexible with morals? You're in the right place.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 mb-12">
            {services.map(service => (
                <Card key={service.title} className="border-2 border-primary/20 bg-background/50 text-center">
                    <CardHeader className="items-center">{service.icon}</CardHeader>
                    <CardContent>
                        <h3 className="font-headline text-xl font-bold">{service.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>

        <Card className="mx-auto max-w-3xl border-2 border-primary bg-background/50 shadow-[8px_8px_0px_hsl(var(--primary))]">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Hire Deadpool Form (For Entertainment Purposes Only. Probably.)</CardTitle>
            </CardHeader>
            <CardContent>
            {isSubmitted && reactionGif ? (
              <div className="text-center">
                <h3 className="font-headline text-2xl font-bold">Alright, I'll think about it.</h3>
                <p className="text-muted-foreground mb-4">Here's my reaction to your very interesting proposal.</p>
                <Image
                  src={reactionGif.imageUrl}
                  alt={reactionGif.description}
                  width={480}
                  height={360}
                  className="mx-auto rounded-lg border-2 border-primary/50"
                  data-ai-hint={reactionGif.imageHint}
                />
              </div>
            ) : (
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="target"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="font-headline text-lg">Who do you want me to 'deal with' (hypothetically)?</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., That squirrel that keeps judging me" {...field} className="border-primary/50"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="reason"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="font-headline text-lg">Why should I care?</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., It stole my last chimichanga" {...field} className="border-primary/50"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="weapon"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="font-headline text-lg">Preferred weapon choice?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger className="border-primary/50">
                                <SelectValue placeholder="Select a method of... persuasion" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent className="border-primary/50 bg-background">
                                <SelectItem value="guns">Guns</SelectItem>
                                <SelectItem value="swords">Swords</SelectItem>
                                <SelectItem value="insults">Insults (my favorite)</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" className="comic-button-primary w-full py-6 text-lg">
                        Submit Hypothetical Job Request
                    </Button>
                    </form>
                </Form>
            )}
            </CardContent>
        </Card>
      </div>
    </section>
  );
}

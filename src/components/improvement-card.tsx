
"use client";

import { useState } from "react";
import Image from "next/image";
import type { Improvement } from "@/lib/improvements";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

interface ImprovementCardProps {
  story: Improvement;
}

export function ImprovementCard({ story }: ImprovementCardProps) {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">{story.name}'s Journey</CardTitle>
        <CardDescription className="font-body text-md">{story.story}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden group">
                <Image
                    src={story.beforeImage}
                    alt={`Before photo of ${story.name}`}
                    data-ai-hint={story.dataAiHintBefore}
                    fill
                    className="object-cover"
                />
                <div 
                    className="absolute top-0 left-0 h-full w-full overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)`}}
                >
                    <Image
                        src={story.afterImage}
                        alt={`After photo of ${story.name}`}
                        data-ai-hint={story.dataAiHintAfter}
                        fill
                        className="object-cover"
                    />
                </div>
                <div 
                    className="absolute top-0 h-full bg-white/50 w-1 transition-opacity duration-300 opacity-100 sm:opacity-0 group-hover:opacity-100"
                    style={{ left: `calc(${sliderValue}% - 2px)`}}
                >
                    <div className="bg-white h-full w-full"></div>
                </div>
            </div>
            <div className="flex items-center gap-4 pt-2">
                <span className="font-body font-semibold">Before</span>
                <Slider
                    value={[sliderValue]}
                    onValueChange={(value) => setSliderValue(value[0])}
                    max={100}
                    step={0.1}
                    aria-label={`Show transformation of ${story.name}`}
                />
                <span className="font-body font-semibold">After</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

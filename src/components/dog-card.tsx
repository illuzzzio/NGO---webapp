import Image from "next/image";
import type { Dog } from "@/lib/dogs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "./ui/button";

interface DogCardProps {
  dog: Dog;
}

export function DogCard({ dog }: DogCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative w-full h-56">
          <Image
            src={dog.image}
            alt={`A picture of ${dog.name}`}
            data-ai-hint={dog.dataAiHint}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-6">
          <CardTitle className="font-headline text-2xl">{dog.name}</CardTitle>
          <CardDescription className="font-body">{dog.breed}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        <p className="font-body text-muted-foreground">{dog.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-6 pt-0">
        <Badge variant="secondary" className="font-bold">{dog.age}</Badge>
        <Button variant="outline">More Info</Button>
      </CardFooter>
    </Card>
  );
}

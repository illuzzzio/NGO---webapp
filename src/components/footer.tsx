import Link from "next/link";
import { PawPrint, Twitter, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-card border-t">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <PawPrint className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-2xl">Raksana Anathashvan Foundation</span>
            </Link>
            <p className="text-muted-foreground font-body">Giving every dog a second chance.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:col-span-2">
            <div className="space-y-2">
              <h4 className="font-headline font-bold">Quick Links</h4>
              <ul className="space-y-1 font-body">
                <li><Link href="/dogs" className="text-muted-foreground hover:text-primary">Our Dogs</Link></li>
                <li><Link href="/donate" className="text-muted-foreground hover:text-primary">Donate</Link></li>
                <li><Link href="/feedback" className="text-muted-foreground hover:text-primary">Feedback</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-headline font-bold">Get Involved</h4>
              <ul className="space-y-1 font-body">
                <li><Link href="/dogs" className="text-muted-foreground hover:text-primary">Adoption Process</Link></li>
                <li><p className="text-muted-foreground">Volunteer (Coming Soon)</p></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-headline font-bold">Connect</h4>
              <div className="flex space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-muted-foreground font-body">
          <p>&copy; {year} Raksana Anathashvan Foundation. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

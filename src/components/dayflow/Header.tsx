import { CalendarClock } from "lucide-react";

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto p-4 flex items-center gap-4">
        <CalendarClock className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold font-headline text-foreground">
            DayFlow
          </h1>
          <p className="text-sm text-muted-foreground">
            Plan your day with the power of AI.
          </p>
        </div>
      </div>
    </header>
  );
}

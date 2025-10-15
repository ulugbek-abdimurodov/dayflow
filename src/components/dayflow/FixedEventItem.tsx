"use client";

import type { FixedEvent } from "@/lib/types";
import { Button } from "../ui/button";
import { Clock, Trash2 } from "lucide-react";

interface FixedEventItemProps {
  event: FixedEvent;
  onDelete: (id: string) => void;
}

export function FixedEventItem({ event, onDelete }: FixedEventItemProps) {
  return (
    <li className="flex items-center justify-between p-3 bg-card rounded-lg border">
      <div className="flex flex-col gap-1">
        <span className="font-semibold">{event.name}</span>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{event.startTime}</span>
          <span className="flex items-center gap-1">
             <Clock className="h-4 w-4" />
             {event.duration} min
          </span>
        </div>
      </div>
      <Button variant="ghost" size="icon" onClick={() => onDelete(event.id)}>
        <Trash2 className="h-4 w-4" />
        <span className="sr-only">Delete event</span>
      </Button>
    </li>
  );
}

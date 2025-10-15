"use client";

import type { FixedEvent } from "@/lib/types";
import { FixedEventItem } from "./FixedEventItem";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { CalendarDays } from "lucide-react";

interface FixedEventListProps {
  events: FixedEvent[];
  onDeleteEvent: (id: string) => void;
}

export function FixedEventList({ events, onDeleteEvent }: FixedEventListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-6 w-6" />
            Your Fixed Events
        </CardTitle>
      </CardHeader>
      <CardContent>
        {events.length > 0 ? (
          <ul className="space-y-3">
            {events.map((event) => (
              <FixedEventItem
                key={event.id}
                event={event}
                onDelete={onDeleteEvent}
              />
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            No fixed events added.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

"use client";

import { useState } from "react";
import type { ScheduledTask } from "@/lib/types";
import { Checkbox } from "../ui/checkbox";
import { cn } from "@/lib/utils";

interface ScheduledTaskItemProps {
  task: ScheduledTask;
}

export function ScheduledTaskItem({ task }: ScheduledTaskItemProps) {
  const [completed, setCompleted] = useState(false);
  const id = `task-${task.name.replace(/\s+/g, "-")}`;

  return (
    <li className="relative flex items-start gap-4 pl-10">
       <div className="absolute left-4 top-5 -translate-x-1/2 w-3 h-3 bg-primary rounded-full" />
      <div className="flex-grow">
        <div className="flex items-center justify-between">
           <label
            htmlFor={id}
            className={cn(
              "font-semibold transition-colors",
              completed && "line-through text-muted-foreground"
            )}
          >
            {task.name}
          </label>
           <Checkbox id={id} checked={completed} onCheckedChange={(checked) => setCompleted(!!checked)} />
        </div>
        <p className="text-sm text-muted-foreground">
          {task.startTime} - {task.endTime}
        </p>
      </div>
    </li>
  );
}

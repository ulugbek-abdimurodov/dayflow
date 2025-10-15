"use client";

import type { Task, Priority } from "@/lib/types";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Clock, Flag, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskItemProps {
  task: Task;
  onDelete: (id: string) => void;
}

const priorityStyles: Record<Priority, string> = {
  high: "bg-red-500 text-white hover:bg-red-500/90 border-transparent",
  medium: "bg-yellow-500 text-white hover:bg-yellow-500/90 border-transparent",
  low: "bg-green-500 text-white hover:bg-green-500/90 border-transparent",
};

export function TaskItem({ task, onDelete }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between p-3 bg-card rounded-lg border">
      <div className="flex flex-col gap-1">
        <span className="font-semibold">{task.name}</span>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
           <span className="flex items-center gap-1">
             <Clock className="h-4 w-4" />
             {task.duration} min
           </span>
           <Badge className={cn("capitalize", priorityStyles[task.priority])}>
            <Flag className="h-3 w-3 mr-1" />
            {task.priority}
           </Badge>
        </div>
      </div>
      <Button variant="ghost" size="icon" onClick={() => onDelete(task.id)}>
        <Trash2 className="h-4 w-4" />
        <span className="sr-only">Delete task</span>
      </Button>
    </li>
  );
}

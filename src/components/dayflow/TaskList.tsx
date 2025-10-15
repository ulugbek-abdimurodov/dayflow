"use client";

import type { Task } from "@/lib/types";
import { TaskItem } from "./TaskItem";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ClipboardList } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  onDeleteTask: (id: string) => void;
}

export function TaskList({ tasks, onDeleteTask }: TaskListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-6 w-6" />
            Your Tasks
        </CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.length > 0 ? (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} onDelete={onDeleteTask} />
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            No tasks added yet.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

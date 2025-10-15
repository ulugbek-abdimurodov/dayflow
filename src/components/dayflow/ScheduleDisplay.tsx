"use client";

import type { ScheduledTask, Task } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { LayoutList, AlertTriangle } from "lucide-react";
import { ScheduledTaskItem } from "./ScheduledTaskItem";
import { ScheduleSkeleton } from "./ScheduleSkeleton";

interface ScheduleDisplayProps {
  scheduledTasks: ScheduledTask[];
  unscheduledTasks: Task[];
  isLoading: boolean;
  isInitial: boolean;
}

export function ScheduleDisplay({
  scheduledTasks,
  unscheduledTasks,
  isLoading,
  isInitial,
}: ScheduleDisplayProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LayoutList className="h-6 w-6" />
          Your Schedule
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <ScheduleSkeleton />
        ) : isInitial ? (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-16">
            <LayoutList className="h-16 w-16 mb-4" />
            <p>Your generated schedule will appear here.</p>
            <p className="text-sm">Add tasks and events, then click "Generate Schedule".</p>
          </div>
        ) : (
          <div className="space-y-6">
            {scheduledTasks.length > 0 && (
              <div className="relative">
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-border -z-10" />
                <ul className="space-y-4">
                  {scheduledTasks.map((task, index) => (
                    <ScheduledTaskItem key={index} task={task} />
                  ))}
                </ul>
              </div>
            )}
            {unscheduledTasks.length > 0 && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Couldn't Schedule All Tasks</AlertTitle>
                <AlertDescription>
                  <p className="mb-2">The following tasks could not be scheduled due to time constraints:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {unscheduledTasks.map((task) => (
                      <li key={task.name}>{task.name}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
            {!isLoading && scheduledTasks.length === 0 && unscheduledTasks.length === 0 && !isInitial && (
                 <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-16">
                    <p>No tasks were scheduled.</p>
                    <p className="text-sm">Try adding some tasks to get started.</p>
                 </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

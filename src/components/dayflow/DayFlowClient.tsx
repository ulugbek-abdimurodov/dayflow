"use client";

import { useState } from "react";
import type { Task, FixedEvent, ScheduledTask, Priority } from "@/lib/types";
import { TaskForm } from "./TaskForm";
import { FixedEventForm } from "./FixedEventForm";
import { TaskList } from "./TaskList";
import { FixedEventList } from "./FixedEventList";
import { ScheduleDisplay } from "./ScheduleDisplay";
import { Button } from "../ui/button";
import { handleGenerateSchedule } from "@/app/actions";
import { LoaderCircle, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DayFlowClient() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [fixedEvents, setFixedEvents] = useState<FixedEvent[]>([]);
  const [scheduledTasks, setScheduledTasks] = useState<ScheduledTask[]>([]);
  const [unscheduledTasks, setUnscheduledTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitial, setIsInitial] = useState(true);
  const { toast } = useToast();

  const handleAddTask = (task: Omit<Task, "id">) => {
    setTasks((prev) => [...prev, { ...task, id: crypto.randomUUID() }]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleAddEvent = (event: Omit<FixedEvent, "id">) => {
    setFixedEvents((prev) => [...prev, { ...event, id: crypto.randomUUID() }]);
  };

  const handleDeleteEvent = (id: string) => {
    setFixedEvents((prev) => prev.filter((event) => event.id !== id));
  };

  const onGenerateSchedule = async () => {
    if (tasks.length === 0) {
      toast({
        title: "No tasks to schedule",
        description: "Please add at least one task before generating a schedule.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setIsInitial(false);

    const input = {
      tasks: tasks.map(({ id, ...rest }) => rest),
      fixedEvents: fixedEvents.map(({ id, ...rest }) => rest),
    };

    const result = await handleGenerateSchedule(input);

    if (result.success && result.data) {
      setScheduledTasks(result.data.scheduledTasks || []);
      setUnscheduledTasks(result.data.unScheduledTasks || []);
    } else {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      });
      setScheduledTasks([]);
      setUnscheduledTasks([]);
    }

    setIsLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="space-y-8">
        <TaskForm onAddTask={handleAddTask} />
        <FixedEventForm onAddEvent={handleAddEvent} />
        <div className="space-y-4">
          <TaskList tasks={tasks} onDeleteTask={handleDeleteTask} />
          <FixedEventList events={fixedEvents} onDeleteEvent={handleDeleteEvent} />
        </div>
        <Button
          onClick={onGenerateSchedule}
          disabled={isLoading}
          size="lg"
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        >
          {isLoading ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            <Sparkles />
          )}
          Generate Schedule
        </Button>
      </div>

      <div className="lg:sticky lg:top-8">
        <ScheduleDisplay
          scheduledTasks={scheduledTasks}
          unscheduledTasks={unscheduledTasks}
          isLoading={isLoading}
          isInitial={isInitial}
        />
      </div>
    </div>
  );
}

import DayFlowClient from '@/components/dayflow/DayFlowClient';
import { Header } from '@/components/dayflow/Header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body text-foreground">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <DayFlowClient />
      </main>
    </div>
  );
}

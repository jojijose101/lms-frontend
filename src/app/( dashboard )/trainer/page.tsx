import { LogoutButton } from "@/src/components/layout/logout-button";

export default function TrainerDashboardPage() {
  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">Trainer Dashboard</h1>
      <p className="text-slate-600">Trainer LMS workspace.</p>
      <LogoutButton />
    </main>
  );
}
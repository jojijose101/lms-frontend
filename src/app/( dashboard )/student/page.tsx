import { LogoutButton } from "@/src/components/layout/logout-button";

export default function StudentDashboardPage() {
  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">Student Dashboard</h1>
      <p className="text-slate-600">Student LMS workspace.</p>
      <LogoutButton />
    </main>
  );
}
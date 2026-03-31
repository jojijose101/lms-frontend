import { LogoutButton } from "@/src/components/layout/logout-button";

export default function AdminDashboardPage() {
  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p className="text-slate-600">Admin LMS workspace.</p>
      <LogoutButton />
    </main>
  );
}
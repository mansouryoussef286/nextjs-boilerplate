import { Metadata } from "next";
import Dashboard from "./dashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "check all your website stats in one place",
};


export default async function DashboardPage() {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <h1 className="text-2xl font-bold mb-4 col-span-full">Dashboard</h1>
      <Dashboard />

    </div>
  );
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fleet Management",
  description: "Manage your vehicles, trips, and maintenance schedules all in one place.",
};

export default function OthersPage() {
  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-bold">Fleet Management</h2>
      <p className="text-gray-600">
        Welcome to the Fleet Management module. Choose a section from the sidebar
        to get started:
      </p>

      <ul className="list-disc pl-6 text-gray-700">
        <li>Vehicles – manage the company’s fleet of cars and trucks</li>
        <li>Trips – track journeys, drivers, and destinations
          but
        </li>
        <li>Maintenance – schedule and track vehicle servicing</li>
      </ul>
    </div>
  )
}

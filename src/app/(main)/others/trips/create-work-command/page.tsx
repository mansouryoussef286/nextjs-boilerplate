"use client";

import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { tripss } from "@/data/tripsdata"

export default function CreateWorkCommandPage() {
  const router = useRouter();
  const [driver, setDriver] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // create new trip
    const newTrip = {
      id: tripss.length + 1,
      driver,
      destination,
      date,
    };

    // push into mock data
    tripss.push(newTrip);

    console.log("Trip added:", newTrip, tripss);

    router.push("/others/trips");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Create Trip</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <Input
          placeholder="Driver name"
          value={driver}
          onChange={(e) => setDriver(e.target.value)}
          required
        />
        <Input
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        />
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <Button type="submit" className="w-full">
          Save
        </Button>
      </form>
    </div>
  );
}

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { tripss } from "@/data/tripsdata"
import Link from "next/link"
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trips Management",
  description: "Manage and track all trips efficiently in one place.",
};

export default function TripsPage() {

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Trips</h2>
        <Button>
          <Link href={'/others/trips/create-work-command'} >
            + New Work Command
          </Link>
        </Button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex gap-4">
        <Input placeholder="Search trips..." className="w-1/3" />
        {/* later: add Select filters */}
      </div>

      {/* Trips Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tripss.map((trip) => (
              <TableRow key={trip.id}>
                <TableCell>{trip.id}</TableCell>
                <TableCell>{trip.driver}</TableCell>
                <TableCell>{trip.destination}</TableCell>
                <TableCell>{trip.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

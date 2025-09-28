"use client";

import * as React from "react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";

// From shadcn chart UI
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";

import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis } from "recharts";

// Mock data
const workItemsData = [
    { name: "Active", value: 8 },
    { name: "Completed", value: 12 },
];

const vehiclesData = [
    { name: "On Road", count: 15 },
    { name: "In Maintenance", count: 5 },
];

const COLORS = ["#60A5FA", "#34D399", "#1F2937"];

export default function Dashboard() {
    return (
        <>
            {/* Work Items Pie Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>Work Items Status</CardTitle>
                </CardHeader>
                <CardContent className="h-64">
                    <ChartContainer config={{ active: { label: "Active", color: COLORS[0] }, completed: { label: "Completed", color: COLORS[1] } }} className="w-full h-full">
                        <PieChart>
                            <Pie
                                data={workItemsData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={80}
                                label
                            >
                                {workItemsData.map((entry, idx) => (
                                    <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ChartContainer>
                </CardContent>
            </Card>

            {/* Vehicles Bar Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>Vehicles Status</CardTitle>
                </CardHeader>
                <CardContent className="h-64">
                    <ChartContainer config={{ onRoad: { label: "On Road", color: COLORS[0] }, maintenance: { label: "In Maintenance", color: COLORS[1] } }} className="w-full h-full">
                        <BarChart data={vehiclesData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="count" fill={COLORS[0]} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </>
    );
}

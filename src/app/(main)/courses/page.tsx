import "server-only";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import api from "@/lib/api/api";
import { Course } from "./courses";

export const metadata: Metadata = {
    title: "Courses",
    description: "Explore our range of courses and enhance your skills.",
};

export default async function CoursesPage() {
    // const t = await getTranslations(); // because server component

    await new Promise((resolve) => setTimeout(resolve, 500));
    const courses: Course[] = await api.Post<Course[]>('/courses/list/all') || [];
    
    return (
        <div>
            <h1 className="text-2xl font-bold">Courses</h1>
            <div className="mt-2 text-gray-600 dark:text-gray-300">
                {/* render courses in cards */}
                {courses.map((course) => (
                    <div key={course.Id} className="border p-4 rounded mb-4">
                        <h2 className="text-xl font-semibold">{course.Name}</h2>
                        <p>{course.Description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}


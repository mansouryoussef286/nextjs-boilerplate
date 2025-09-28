"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { sidebarMenu } from "@/data/sideBarMenu";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// use shadcn sidebar next
export default function Sidebar() {
  const pathname = usePathname();
  const [openItems, setOpenItems] = useState<string[]>([]);

  // Ensure active section is always opened when path changes
  useEffect(() => {
    const activeSection = sidebarMenu.find(
      (section) =>
        section.items?.length &&
        section.items.some((item) => pathname.startsWith(item.path))
    );
    if (activeSection && !openItems.includes(activeSection.id)) {
      setOpenItems((prev) => [...prev, activeSection.id]);
    }
  }, [pathname]);

  return (
    <aside className="w-64 p-4 space-y-2">
      <Accordion
        type="multiple"
        className="w-full"
        value={openItems}
        onValueChange={setOpenItems} 
      >
        {sidebarMenu.map((menu) =>
          menu.items && menu.items.length > 0 ? (
            <AccordionItem key={menu.id} value={menu.id}>
              <AccordionTrigger>{menu.title}</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 pl-4">
                  {menu.items.map((item) => (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        className={`block rounded px-2 py-1 hover:bg-gray-200 ${
                          pathname === item.path
                            ? "bg-gray-300 font-semibold"
                            : ""
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ) : (
            <div key={menu.id} className="py-1">
              <Link
                href={menu.path!}
                className={`block rounded px-2 py-1 hover:bg-gray-200 ${
                  pathname === menu.path ? "bg-gray-300 font-semibold" : ""
                }`}
              >
                {menu.title}
              </Link>
            </div>
          )
        )}
      </Accordion>
    </aside>
  );
}

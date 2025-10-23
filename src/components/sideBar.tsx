"use client";

import Link from "next/link";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MenuItem, sidebarMenu, SubItem } from "@/data/sideBarMenu";
import { usePathname } from "next/navigation";
import { useEffect, useState, useMemo, ForwardRefExoticComponent, RefAttributes } from "react";
import { ChevronDown, Icon, LucideProps } from "lucide-react";

import {
  Sidebar as CustomSidebar, // Renamed to avoid conflict with the function name
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton, // Replaces our custom button logic
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem, // Replaces our custom div wrapper
} from "@/components/ui/sidebar";
import { useLocale } from "next-intl";


// Component for a link inside a collapsible section (Sub-Item)
const SidebarMenuSubItemWrapper = ({ item, pathname }: { item: SubItem, pathname: string }) => {
  const isActive = pathname === item.path;

  return (
    <SidebarMenuSubItem>
      <Link href={item.path} passHref>
        <Button
          variant="ghost"
          className={`h-auto w-full justify-start text-sm px-3 py-2 transition-colors pl-8
            ${isActive ? "bg-accent text-accent-foreground font-semibold" : "hover:bg-muted"}`}
        >
          {item.label}
        </Button>
      </Link>
    </SidebarMenuSubItem>
  );
};

export default function Sidebar() {
  const pathname = usePathname();
  const [openItems, setOpenItems] = useState<string[]>([]);

  const activeSectionId = useMemo(() => {
    const activeSection = sidebarMenu.find(
      (section) =>
        section.items?.length &&
        section.items.some((item) => pathname.startsWith(item.path!))
    );
    return activeSection?.id || null;
  }, [pathname]);

  useEffect(() => {
    if (activeSectionId && !openItems.includes(activeSectionId)) {
      setOpenItems((prev) => [...prev, activeSectionId]);
    }
  }, [activeSectionId, openItems]);

  const handleToggle = (id: string, isCurrentlyOpen: boolean) => {
    setOpenItems(prev =>
      isCurrentlyOpen
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const locale = useLocale();
  const isRTL = ['ar'].includes(locale);
  return (
    // Use the CustomSidebar wrapper
    <CustomSidebar
      collapsible="icon"
      side={isRTL ? "right" : "left"}
      variant="sidebar" // shape of sidebar div
    >
      <SidebarContent >
        <SidebarGroup>
          <SidebarGroupLabel>Nextjs POC</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarMenu.map((menu: MenuItem) => {
                const isCollapsible = menu.items && menu.items.length > 0;
                const isExpanded = openItems.includes(menu.id);

                // Determine if the parent is active for coloring the main button
                const isActiveParent = menu.items?.some(item => pathname.startsWith(item.path!));
                const isDirectlyActive = pathname === menu.path;

                if (!isCollapsible) {
                  return (
                    <SidebarMenuItem key={menu.id}>
                      <Link href={menu.path} passHref>
                        <SidebarMenuButton isActive={isDirectlyActive}>
                          <menu.icon />
                          {menu.title}
                        </SidebarMenuButton>
                      </Link>
                    </SidebarMenuItem>
                  );
                }

                // Collapsible Menu Structure
                return (
                  <Collapsible
                    key={menu.id}
                    open={isExpanded}
                    onOpenChange={() => handleToggle(menu.id, isExpanded)}
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton isActive={isActiveParent}>
                          <menu.icon />
                          <span className="w-full">{menu.title}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>

                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {menu.items!.map((item) => {
                            return (
                              <SidebarMenuSubItem key={item.path}>
                                <Link href={item.path} passHref>
                                  <SidebarMenuButton isActive={pathname === item.path}>
                                    {item.label}
                                  </SidebarMenuButton>
                                </Link>
                              </SidebarMenuSubItem>
                            );
                          })}
                        </SidebarMenuSub>

                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </CustomSidebar>
  );
}
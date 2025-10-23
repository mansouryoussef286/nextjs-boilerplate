// import Sidebar from "@/components/sideBar";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Suspense } from "react";
import LoadingPlaceholder from "@/components/loadingPlaceholder";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/sideBar";

export default function MainLayout(
  {
    children,
    // modal
  }:
    {
      children: React.ReactNode,
      // modal: React.ReactNode
    }) {
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-neutral-800">
      <SidebarProvider>
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <Suspense fallback={<LoadingPlaceholder />}>
            <main className="flex-1 p-6">{children}</main>
          </Suspense>
          {/* {modal} */}
          <Footer />
        </div>
      </SidebarProvider>
    </div>
  );

}

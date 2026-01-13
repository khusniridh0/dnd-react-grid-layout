import { AppSidebar } from "@/components/dashbaord/app-sidebar"
import { ContainHeader } from "@/components/dashbaord/contain-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { DndProvider } from "@/components/canvas/dnd-provider"

export function DashboardLayout({ children }) {
    return (
        <DndProvider>
            <SidebarProvider>
                <AppSidebar />
                <SidebarInset>
                    <ContainHeader />
                    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                        {children}
                    </div>
                </SidebarInset>
            </SidebarProvider>
        </DndProvider>
    )
}
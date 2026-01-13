import { AppContent } from "@/components/dashbaord/app-content";
import { DashboardLayout } from "@/layouts/dashboard";

export default function Home() {
    return (
        <DashboardLayout>
            <AppContent />
        </DashboardLayout>
    )
}
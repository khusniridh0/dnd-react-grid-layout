import { AppContent } from "@/components/dashbaord/app-content";
import { DashboardLayout } from "@/layouts/dashboard";
import { Grid } from "@/components/widgets/grid";
import { Chart } from "@/components/widgets/chart";
import { Text } from "@/components/widgets/text";

export default function Home() {
    return (
        <DashboardLayout>
            <AppContent >
                <Grid />
                <Chart />
                <Text />
            </AppContent>
        </DashboardLayout>
    )
}
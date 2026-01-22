import { NavMenu } from "@/components/dashbaord/nav-menus"
import { NavUser } from "@/components/dashbaord/nav-user"
import { TeamSwitcher } from "@/components/dashbaord/team-switcher"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "@/components/ui/sidebar"
import { AudioWaveform, Command, Frame, GalleryVerticalEnd, PieChart, Text } from "lucide-react"

// This is sample data.
const data = {
    user: {
        name: "shadcn",
        email: "m@example.com",
        avatar: "/avatars/shadcn.jpg",
    },
    teams: [
        {
            name: "Acme Inc",
            logo: GalleryVerticalEnd,
            plan: "Enterprise",
        },
        {
            name: "Acme Corp.",
            logo: AudioWaveform,
            plan: "Startup",
        },
        {
            name: "Evil Corp.",
            logo: Command,
            plan: "Free",
        },
    ],
    menus: [
        {
            name: "Grid Panel",
            url: "#",
            icon: Frame,
            component: 'Grid',
        },
        {
            name: "Chart Bar",
            url: "#",
            icon: PieChart,
            component: 'Chart',
        },
        {
            name: "Text Elemet",
            url: "#",
            icon: Text,
            component: 'Text',
        },
    ],
}

export function AppSidebar({ ...props }) {
    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <TeamSwitcher teams={data.teams} />
            </SidebarHeader>
            <SidebarContent>
                <NavMenu menus={data.menus} />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}

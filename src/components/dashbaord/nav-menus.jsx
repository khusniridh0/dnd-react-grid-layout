import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { DraggableWidgetItem } from "@/components/canvas/draggable-widget-item"

export function NavMenu({ menus }) {
    return (
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel>Widgets</SidebarGroupLabel>
            <SidebarMenu>
                {menus.map((item) => {
                    return (
                        <SidebarMenuItem key={item.name}>
                            <DraggableWidgetItem 
                                widgetType={item.component}
                                name={item.name}
                            />
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    )
}

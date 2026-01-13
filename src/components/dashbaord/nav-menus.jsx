import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { DraggableWidgetItem } from "@/components/canvas/draggable-widget-item"

const WIDGET_TYPE_MAP = {
    "Grid": "Grid",
    "Chat": "Chart",
    "Text": "Text",
}

export function NavMenu({ menus }) {
    return (
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel>Widgets</SidebarGroupLabel>
            <SidebarMenu>
                {menus.map((item) => {
                    const widgetType = WIDGET_TYPE_MAP[item.name] || item.name;
                    return (
                        <SidebarMenuItem key={item.name}>
                            <DraggableWidgetItem 
                                widgetType={widgetType}
                                name={item.name}
                            />
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    )
}

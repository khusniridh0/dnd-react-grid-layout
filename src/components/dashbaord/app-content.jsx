import { DroppableCanvas } from "@/components/canvas/droppable-canvas";
import { LayoutControls } from "@/components/canvas/layout-controls";

export function AppContent() {
    return (
        <>
            <LayoutControls />
            <DroppableCanvas />
        </>
    )
}
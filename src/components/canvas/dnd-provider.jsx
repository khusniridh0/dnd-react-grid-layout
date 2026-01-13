import { DndContext, DragOverlay, PointerSensor, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useState } from 'react';
import useLayoutStore from '@/store/layout-store';

export function DndProvider({ children }) {
  const [activeId, setActiveId] = useState(null);
  const [activeData, setActiveData] = useState(null);
  const { addNode, addToCanvas } = useLayoutStore();

  // Use sensors without activation constraint for easier dragging
  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor)
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    console.log('Drag ended:', { active: active.id, over: over?.id, data: active.data.current });

    // Check if dropped on canvas
    if (over && over.id === 'canvas') {
      // Check if it's a widget drag
      if (active.data.current?.type === 'widget') {
        const widgetType = active.data.current.widgetType;
        if (widgetType) {
          // Generate unique ID
          const nodeId = `${widgetType.toLowerCase()}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

          // Create new node
          const newNode = {
            id: nodeId,
            type: 'widget',
            widgetType,
            layout: {
              x: 0,
              y: 0,
              w: 4,
              h: 4,
            },
          };

          console.log('Adding new node:', newNode);

          // Add to store
          addNode(newNode);
          addToCanvas(nodeId);
        }
      }
    }

    setActiveId(null);
    setActiveData(null);
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={(event) => {
        console.log('Drag started:', event.active.id, event.active.data.current);
        setActiveId(event.active.id);
        setActiveData(event.active.data.current);
      }}
      onDragEnd={handleDragEnd}
    >
      {children}
      <DragOverlay>
        {activeId && activeData ? (
          <div className="opacity-50 bg-gray-100 border-2 border-dashed border-gray-400 p-4 rounded-lg">
            Dragging {activeData.widgetType || 'item'}...
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}


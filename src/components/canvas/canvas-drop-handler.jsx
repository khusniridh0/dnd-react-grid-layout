import { useDndMonitor } from '@dnd-kit/core';
import useLayoutStore from '@/store/layout-store';

export function CanvasDropHandler() {
  const { addNode, addToCanvas } = useLayoutStore();

  useDndMonitor({
    onDragEnd(event) {
      const { active, over } = event;

      // Check if dropped on canvas
      if (!over || over.id !== 'canvas') return;

      // Check if it's a widget drag
      if (active.data.current?.type !== 'widget') return;

      const widgetType = active.data.current.widgetType;
      if (!widgetType) return;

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

      // Add to store
      addNode(newNode);
      addToCanvas(nodeId);
    },
  });

  return null;
}


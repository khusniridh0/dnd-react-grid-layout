import { useDroppable } from '@dnd-kit/core';
import { LayoutCanvas } from './layout-canvas';

export function DroppableCanvas() {
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas',
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        w-full h-full min-h-screen
        ${isOver ? 'bg-blue-50 border-2 border-blue-300 border-dashed' : ''}
        transition-colors
      `}
    >
      <LayoutCanvas />
    </div>
  );
}


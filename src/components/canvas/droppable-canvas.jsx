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
        w-full h-full border-1
        ${isOver ? 'bg-blue-50 border-red-300 border-dashed' : ''}
        transition-colors
      `}
    >
      <LayoutCanvas />
    </div>
  );
}


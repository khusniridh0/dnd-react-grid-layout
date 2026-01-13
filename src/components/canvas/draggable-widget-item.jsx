import { useDraggable } from '@dnd-kit/core';
import { Frame, PieChart, Text as TextIcon } from 'lucide-react';

const WIDGET_ICONS = {
  Grid: Frame,
  Chart: PieChart,
  Text: TextIcon,
};

export function DraggableWidgetItem({ widgetType, name }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `widget-${widgetType}`,
    data: {
      type: 'widget',
      widgetType,
    },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const Icon = WIDGET_ICONS[widgetType] || Frame;

  return (
    <button
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      type="button"
      className={`
        flex items-center gap-2 p-3 rounded-lg border-2 border-dashed border-gray-300 
        cursor-grab active:cursor-grabbing hover:border-gray-400 hover:bg-gray-50
        transition-colors select-none touch-none w-full text-left
        bg-transparent
        ${isDragging ? 'opacity-50' : ''}
      `}
    >
      <Icon className="w-4 h-4 pointer-events-none flex-shrink-0" />
      <span className="text-sm font-medium pointer-events-none">{name}</span>
    </button>
  );
}


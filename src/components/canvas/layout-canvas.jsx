import { useMemo, useState, useEffect } from 'react';
import { Responsive } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import useLayoutStore from '@/store/layout-store';
import { Grid } from '@/components/widgets/grid';
import { Chart } from '@/components/widgets/chart';
import { Text } from '@/components/widgets/text';

const WIDGET_COMPONENTS = {
  Grid,
  Chart,
  Text,
};

export function LayoutCanvas() {
  const { nodes, rootCanvas, updateNodeLayout } = useLayoutStore();
  const [width, setWidth] = useState(1200);

  // Debug: log state
  useEffect(() => {
    console.log('LayoutCanvas state:', { 
      rootCanvasLength: rootCanvas.length, 
      rootCanvas, 
      nodesCount: Object.keys(nodes).length,
      nodes 
    });
  }, [rootCanvas, nodes]);

  // Calculate container width
  useEffect(() => {
    const updateWidth = () => {
      const container = document.querySelector('.layout-container');
      if (container) {
        setWidth(container.offsetWidth || 1200);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Convert nodes to react-grid-layout format
  const layouts = useMemo(() => {
    const lg = [];
    const md = [];
    const sm = [];
    const xs = [];

    rootCanvas.forEach((nodeId) => {
      const node = nodes[nodeId];
      if (!node || node.type !== 'widget') return;

      const layoutItem = {
        i: nodeId,
        x: node.layout.x,
        y: node.layout.y,
        w: node.layout.w,
        h: node.layout.h,
        minW: 2,
        minH: 2,
      };

      lg.push(layoutItem);
      md.push(layoutItem);
      sm.push(layoutItem);
      xs.push(layoutItem);
    });

    return { lg, md, sm, xs };
  }, [nodes, rootCanvas]);

  const handleLayoutChange = (currentLayout) => {
    // Update layout for each changed item
    currentLayout.forEach((item) => {
      const node = nodes[item.i];
      if (node && node.type === 'widget') {
        updateNodeLayout(item.i, {
          x: item.x,
          y: item.y,
          w: item.w,
          h: item.h,
        });
      }
    });
  };

  // Debug info
  const hasWidgets = rootCanvas.length > 0;
  const layoutItems = rootCanvas.map((nodeId) => {
    const node = nodes[nodeId];
    console.log('Rendering node:', nodeId, node);
    
    if (!node || node.type !== 'widget') {
      console.log('Skipping node:', nodeId, 'reason: not widget or missing');
      return null;
    }

    const WidgetComponent = WIDGET_COMPONENTS[node.widgetType];
    if (!WidgetComponent) {
      console.log('WidgetComponent not found for:', node.widgetType);
      return null;
    }

    console.log('Rendering widget:', nodeId, node.widgetType);

    return (
      <div key={nodeId} className="bg-red-500 rounded-lg shadow-sm border border-gray-200 p-4">
        <WidgetComponent />
      </div>
    );
  }).filter(Boolean);

  return (
    <div className="w-full h-full min-h-screen layout-container">
      {hasWidgets ? (
        <Responsive
          className="layout"
          layouts={layouts}
          breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
          cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
          rowHeight={60}
          width={width}
          onLayoutChange={handleLayoutChange}
          isDraggable={true}
          isResizable={true}
          // margin={[16, 16]}
          // containerPadding={[16, 16]}
        >
          {layoutItems}
        </Responsive>
      ) : (
        <div className="flex items-center justify-center h-full min-h-[400px] text-gray-400">
          <div className="text-center">
            <p className="text-lg mb-2">Canvas kosong</p>
            <p className="text-sm">Drag widget dari sidebar ke sini</p>
          </div>
        </div>
      )}
    </div>
  );
}


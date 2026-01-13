import { create } from 'zustand';

/**
 * @typedef {Object} CanvasNode
 * @property {string} id
 * @property {'widget' | 'container'} type
 * @property {{x: number, y: number, w: number, h: number}} layout
 * @property {string[]} [children]
 */

/**
 * @typedef {Object} ContainerNode
 * @property {string} id
 * @property {'grid' | 'flex'} layoutType
 * @property {number} rows
 * @property {number} cols
 * @property {Array<{id: string, row: number, col: number, rowSpan: number, colSpan: number, childId: string}>} cells
 */

/**
 * @typedef {CanvasNode | ContainerNode} Node
 */

/**
 * @typedef {Object} LayoutState
 * @property {Record<string, Node>} nodes
 * @property {string[]} rootCanvas
 */

const useLayoutStore = create((set, get) => ({
  // State
  nodes: {},
  rootCanvas: [],

  // Actions
  addNode: (node) => {
    set((state) => ({
      nodes: {
        ...state.nodes,
        [node.id]: node,
      },
    }));
  },

  addToCanvas: (nodeId) => {
    set((state) => ({
      rootCanvas: [...state.rootCanvas, nodeId],
    }));
  },

  removeFromCanvas: (nodeId) => {
    set((state) => ({
      rootCanvas: state.rootCanvas.filter((id) => id !== nodeId),
    }));
  },

  updateNode: (nodeId, updates) => {
    set((state) => ({
      nodes: {
        ...state.nodes,
        [nodeId]: {
          ...state.nodes[nodeId],
          ...updates,
        },
      },
    }));
  },

  updateNodeLayout: (nodeId, layout) => {
    set((state) => {
      const node = state.nodes[nodeId];
      if (!node || node.type !== 'widget') return state;

      return {
        nodes: {
          ...state.nodes,
          [nodeId]: {
            ...node,
            layout,
          },
        },
      };
    });
  },

  deleteNode: (nodeId) => {
    set((state) => {
      const { [nodeId]: deleted, ...restNodes } = state.nodes;
      return {
        nodes: restNodes,
        rootCanvas: state.rootCanvas.filter((id) => id !== nodeId),
      };
    });
  },

  // Save & Load
  exportState: () => {
    const state = get();
    return JSON.stringify(
      {
        nodes: state.nodes,
        rootCanvas: state.rootCanvas,
      },
      null,
      2
    );
  },

  importState: (stateJson) => {
    try {
      const parsed = JSON.parse(stateJson);
      set({
        nodes: parsed.nodes || {},
        rootCanvas: parsed.rootCanvas || [],
      });
    } catch (error) {
      console.error('Failed to import state:', error);
      throw error;
    }
  },

  reset: () => {
    set({
      nodes: {},
      rootCanvas: [],
    });
  },
}));

export default useLayoutStore;


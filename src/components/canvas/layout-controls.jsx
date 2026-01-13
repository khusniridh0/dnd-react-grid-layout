import { Download, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useLayoutStore from '@/store/layout-store';

export function LayoutControls() {
  const { exportState, importState, reset } = useLayoutStore();

  const handleSave = () => {
    const stateJson = exportState();
    const blob = new Blob([stateJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `layout-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleLoad = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          importState(event.target.result);
        } catch (error) {
          alert('Failed to load layout: ' + error.message);
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the layout? This will remove all widgets.')) {
      reset();
    }
  };

  return (
    <div className="flex gap-2 p-4 border-b border-gray-200 bg-white">
      <Button onClick={handleSave} variant="outline" size="sm">
        <Download className="w-4 h-4 mr-2" />
        Save Layout
      </Button>
      <Button onClick={handleLoad} variant="outline" size="sm">
        <Upload className="w-4 h-4 mr-2" />
        Load Layout
      </Button>
      <Button onClick={handleReset} variant="outline" size="sm" className="text-red-600 hover:text-red-700">
        <Trash2 className="w-4 h-4 mr-2" />
        Reset
      </Button>
    </div>
  );
}


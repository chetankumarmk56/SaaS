import { useState } from 'react';
import { subscriptionService } from '../services/subscriptions';

interface QuickTool {
  name: string;
  price: number;
  category: string;
}

const QUICK_TOOLS: QuickTool[] = [
  { name: 'ChatGPT', price: 20, category: 'AI' },
  { name: 'Notion', price: 10, category: 'Productivity' },
  { name: 'Figma', price: 15, category: 'Design' },
  { name: 'AWS', price: 40, category: 'Cloud' },
  { name: 'GitHub', price: 10, category: 'Developer' },
  { name: 'Netflix', price: 15, category: 'Entertainment' },
];

interface QuickAddToolsProps {
  onAddSuccess: () => void;
}

export const QuickAddTools = ({ onAddSuccess }: QuickAddToolsProps) => {
  const [loadingTool, setLoadingTool] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onAddTool = async (tool: QuickTool) => {
    setError(null);
    setLoadingTool(tool.name);
    try {
      await subscriptionService.create({
        tool_name: tool.name,
        price: tool.price,
        billing_cycle: 'monthly',
        category: tool.category,
      });
      onAddSuccess();
    } catch (err) {
      console.error('Quick add failed', err);
      setError('Could not add tool. Please try again.');
    } finally {
      setLoadingTool(null);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Popular SaaS Tools</h2>
          <p className="text-sm text-gray-500">Quickly add popular tools with standard monthly pricing.</p>
        </div>
      </div>
      {error && <div className="mt-3 text-sm text-red-600">{error}</div>}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {QUICK_TOOLS.map((tool) => (
          <div key={tool.name} className="border border-gray-200 rounded-lg p-3 bg-white">
            <div className="flex items-center justify-between">
              <p className="font-medium text-gray-800">{tool.name}</p>
              <span className="text-xs font-semibold rounded-full bg-blue-100 text-blue-600 px-2 py-0.5">{tool.category}</span>
            </div>
            <p className="mt-1 text-sm text-gray-500">${tool.price.toFixed(0)}/mo</p>
            <button
              onClick={() => onAddTool(tool)}
              disabled={loadingTool !== null}
              className="mt-3 w-full inline-flex items-center justify-center px-2 py-1.5 rounded-md text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50"
            >
              {loadingTool === tool.name ? 'Adding...' : 'Add Tool'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

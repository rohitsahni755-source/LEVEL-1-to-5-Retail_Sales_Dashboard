import { LayoutDashboard, CheckCircle2, Plus, ArrowRight, Type, Paintbrush } from 'lucide-react';

const L5Step1CreateExecutiveDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <LayoutDashboard className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 1: Create Executive Dashboard Page</h2>
          <p className="text-gray-500">Set up the final presentation-ready report page with a professional title banner</p>
        </div>
      </div>

      {/* Previous Levels Complete */}
      <div className="bg-gradient-to-r from-sky-700 via-blue-800 to-slate-900 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-3">
          <CheckCircle2 className="h-8 w-8 text-amber-400" />
          <div>
            <h3 className="text-xl font-bold">Levels 1 through 4 Complete!</h3>
            <p className="text-sky-200">Dataset imported, cleaned, visualized, and enhanced with interactivity</p>
          </div>
        </div>
        <p className="text-sky-100">
          Welcome to Level 5 – Final Dashboard & Presentation! In this final phase, you will bring all your work together into a single, polished, executive-ready dashboard designed for stakeholder presentation.
        </p>
      </div>

      {/* Create New Page */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Plus className="h-5 w-5 mr-2 text-sky-600" />
          Create the Final Report Page
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
            <div>
              <p className="font-medium text-gray-800">Add a new page in Power BI Desktop</p>
              <p className="text-sm text-gray-500">Click the + icon at the bottom next to your existing page tabs</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
            <div>
              <p className="font-medium text-gray-800">Rename the new page</p>
              <p className="text-sm text-gray-500">Double-click the tab and name it <code className="bg-slate-100 px-2 py-0.5 rounded text-sky-700 font-bold">Executive Dashboard</code></p>
            </div>
          </div>
        </div>
      </div>

      {/* Set Background Color */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Paintbrush className="h-5 w-5 mr-2 text-blue-600" />
          Set Canvas Background (Light Gray #F5F7FA)
        </h3>
        
        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
            <ArrowRight className="h-4 w-4 text-sky-600" />
            <span>Click on an empty area of the canvas to select the page</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
            <ArrowRight className="h-4 w-4 text-sky-600" />
            <span>Open the <strong>Format page</strong> pane on the right</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
            <ArrowRight className="h-4 w-4 text-sky-600" />
            <span>Expand <strong>Canvas background</strong></span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
            <ArrowRight className="h-4 w-4 text-sky-600" />
            <span>Set Color to custom hex code: <code className="bg-white px-2 py-1 rounded font-mono text-blue-800 font-bold">#F5F7FA</code></span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
            <ArrowRight className="h-4 w-4 text-sky-600" />
            <span>Set Transparency to <strong>0%</strong> so the background color is solid</span>
          </div>
        </div>
      </div>

      {/* Add Title Banner */}
      <div className="bg-gradient-to-br from-slate-50 to-sky-50 rounded-2xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Type className="h-5 w-5 mr-2 text-slate-700" />
          Add Dashboard Title Banner
        </h3>
        
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <p className="text-sm text-gray-600 mb-3">Insert a text box or shape at the top of the canvas to serve as a professional header banner:</p>
          <div className="bg-[#1F4E79] text-white p-4 rounded-lg shadow">
            <h1 className="text-xl font-bold tracking-wide">Retail Sales Performance Dashboard</h1>
            <p className="text-xs text-[#D9EAF7] mt-1">Executive Summary & Business Insights</p>
          </div>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600">
          <p>• <strong>Text Box Insertion:</strong> Go to Insert tab → Text box</p>
          <p>• <strong>Dashboard Title:</strong> Type "Retail Sales Performance Dashboard"</p>
          <p>• <strong>Font Settings:</strong> Segoe UI Semibold or DIN, size 24-28pt, White text</p>
          <p>• <strong>Background Color:</strong> Set text box background to Primary Dark Blue <code className="bg-white px-2 py-0.5 rounded text-[#1F4E79] font-bold">#1F4E79</code></p>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Setup Complete</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your "Executive Dashboard" page is initialized with a professional #F5F7FA background and a strong #1F4E79 title banner. Next, let's establish our official color theme and typography rules.
        </p>
      </div>
    </div>
  );
};

export default L5Step1CreateExecutiveDashboard;

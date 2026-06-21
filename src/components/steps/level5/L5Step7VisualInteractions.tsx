import { MousePointerClick, CheckCircle2, Link2, Eye, Unlink } from 'lucide-react';

const L5Step7VisualInteractions: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <MousePointerClick className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 7: Verify Visual Interactions</h2>
          <p className="text-gray-500">Ensure slicers dynamically filter all charts and cards, and configure cross-filtering rules</p>
        </div>
      </div>

      {/* Accessing Edit Interactions */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <MousePointerClick className="h-5 w-5 mr-2 text-sky-600" />
          Checking Slicer Functionality across 9 Visuals
        </h3>
        
        <p className="text-sm text-gray-600 mb-4">
          By default, slicers filter all other visuals on the report page. You must explicitly verify this connection so stakeholders don't experience broken filters during live presentation.
        </p>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-3 text-sm text-slate-700 border-b pb-3">
            <span className="w-6 h-6 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-xs">1</span>
            <span>Select the <strong>Category Slicer</strong> at the top of your dashboard.</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-slate-700 border-b pb-3">
            <span className="w-6 h-6 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-xs">2</span>
            <span>Go to the <strong>Format tab</strong> in the ribbon and click <strong>Edit interactions</strong>.</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-slate-700 border-b pb-3">
            <span className="w-6 h-6 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-xs">3</span>
            <span>Inspect the icons above all 4 KPI Cards, 4 Charts, and 1 Table.</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-slate-700">
            <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-xs">✓</span>
            <span>Ensure the <strong>Filter icon</strong> (funnel) is highlighted on all 9 visuals, NOT the None icon (circle with a line).</span>
          </div>
        </div>
      </div>

      {/* Interaction Icons Reference */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Interaction Modes Explained</h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
              <Link2 className="h-6 w-6" />
            </div>
            <h4 className="font-bold text-slate-800 mb-1">Filter (Funnel Icon)</h4>
            <p className="text-xs text-slate-600">Filters out unselected data completely. Recommended for Slicers → All Visuals.</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
              <Eye className="h-6 w-6" />
            </div>
            <h4 className="font-bold text-slate-800 mb-1">Highlight (Bar Icon)</h4>
            <p className="text-xs text-slate-600">Dims unselected data while highlighting the selection. Excellent for Chart → Chart interaction.</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
            <div className="w-12 h-12 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
              <Unlink className="h-6 w-6" />
            </div>
            <h4 className="font-bold text-slate-800 mb-1">None (Circle Slash)</h4>
            <p className="text-xs text-slate-600">Prevents any filtering or highlighting. Useful if you want KPI cards to remain static when clicking charts.</p>
          </div>
        </div>
      </div>

      {/* Testing Slicer Filter Verification */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="font-semibold text-gray-800 mb-3">Live Slicer Verification Test</h3>
        <p className="text-sm text-gray-700 mb-4">
          Before finalizing, perform this exact testing sequence in your Power BI file:
        </p>
        <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
          <li>Select <strong>"Electronics"</strong> in the Category slicer.</li>
          <li>Check that <strong>Total Sales KPI</strong> updates to <code className="bg-white px-1.5 py-0.5 rounded font-bold text-amber-800">$39,254.50</code>.</li>
          <li>Check that <strong>Total Products KPI</strong> updates to <code className="bg-white px-1.5 py-0.5 rounded font-bold text-amber-800">8</code>.</li>
          <li>Select <strong>"TechMart Central"</strong> in the Store slicer. Check that the table shows only products sold at TechMart.</li>
          <li>Click <strong>"Clear all"</strong> (eraser icon) in both slicers to return the dashboard to its default, unfiltered state.</li>
        </ol>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Interactions Confirmed</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          All slicers are correctly wired to filter your charts, table, and KPI cards dynamically. Next, let's verify data accuracy and calculations against the underlying dataset.
        </p>
      </div>
    </div>
  );
};

export default L5Step7VisualInteractions;

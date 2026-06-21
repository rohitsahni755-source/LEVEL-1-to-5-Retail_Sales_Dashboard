import { Camera, CheckCircle2, Image, ExternalLink } from 'lucide-react';

const L5Step9Screenshots: React.FC = () => {
  const screenshots = [
    {
      id: 1,
      title: "Complete Dashboard View",
      filename: "L5_01_Complete_Executive_Dashboard.png",
      description: "Full Executive Dashboard page showing all 12 elements in perfect harmony",
      focus: "Hide side panes, Fit to Page view, unfiltered state",
      color: "sky"
    },
    {
      id: 2,
      title: "Filtered Dashboard Example",
      filename: "L5_02_Filtered_Dashboard_Electronics.png",
      description: "Demonstrate live slicer interaction with 'Electronics' selected",
      focus: "Show Category slicer selection and updated KPI totals ($39,254.50)",
      color: "purple"
    },
    {
      id: 3,
      title: "KPI Section",
      filename: "L5_03_KPI_Section_Focus.png",
      description: "Close-up capture of the four top-level KPI cards and section heading",
      focus: "Show large 28-32pt font, currency formatting, Count Distinct accuracy",
      color: "emerald"
    },
    {
      id: 4,
      title: "Insights Section",
      filename: "L5_04_Product_Insights_Focus.png",
      description: "Capture Section 3: Top 10 Products bar chart, Monthly Trend line, and Product Table",
      focus: "Show Top 10 product ranking, orange trend line, and table granularity",
      color: "amber"
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <Camera className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 9: Capture Final Screenshots</h2>
          <p className="text-gray-500">Document your polished Executive Dashboard for project presentation</p>
        </div>
      </div>

      {/* Screenshot Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {screenshots.map((screenshot) => (
          <div key={screenshot.id} className={`bg-gradient-to-br from-${screenshot.color}-50 to-${screenshot.color}-100 rounded-2xl p-5 border border-${screenshot.color}-200 shadow-sm`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className={`w-8 h-8 bg-${screenshot.color}-600 text-white rounded-full flex items-center justify-center font-bold`}>
                {screenshot.id}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{screenshot.title}</h3>
                <code className="text-xs bg-white/80 px-2 py-0.5 rounded text-gray-700 font-bold">{screenshot.filename}</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">{screenshot.description}</p>
            <div className="bg-white/80 rounded-xl p-3 border border-black/5">
              <p className="text-xs text-gray-600"><strong>Capture Focus:</strong> {screenshot.focus}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Capture Guide */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Image className="h-5 w-5 mr-2 text-sky-600" />
          Pro-Tip: Clean Full-Page Captures
        </h3>
        
        <div className="space-y-3 text-sm text-gray-700">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start space-x-3">
            <ExternalLink className="h-5 w-5 text-[#1F4E79] flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900">1. Collapse Power BI Side Panes</p>
              <p className="text-slate-600 text-xs mt-0.5">Click the collapse arrows ( &gt; ) on the Filters, Visualizations, and Fields panes. This expands your dashboard canvas to occupy the full screen width.</p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start space-x-3">
            <ExternalLink className="h-5 w-5 text-[#1F4E79] flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900">2. Set Page View to 'Fit to Page'</p>
              <p className="text-slate-600 text-xs mt-0.5">Go to View tab → Page view → Select <strong>Fit to Page</strong>. This guarantees your entire dashboard is visible without vertical or horizontal scrollbars.</p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start space-x-3">
            <ExternalLink className="h-5 w-5 text-[#1F4E79] flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900">3. Snipping Tool Shortcut</p>
              <p className="text-slate-600 text-xs mt-0.5">Press <kbd className="bg-white px-2 py-0.5 rounded border font-mono font-bold text-slate-800">Win + Shift + S</kbd> to drag a clean bounding box exactly around the dashboard canvas. Save the images directly to your Screenshots folder.</p>
            </div>
          </div>
        </div>
      </div>

      {/* File Structure Check */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white font-mono text-sm shadow-xl">
        <p className="text-slate-400 mb-3">Verify your official project folder now contains these screenshots:</p>
        <div className="text-amber-400">📁 Retail_Sales_Dashboard/</div>
        <div className="ml-4">
          <div className="text-sky-400">└── 📁 Screenshots/</div>
          <div className="ml-6 space-y-1 text-slate-300">
            <div className="text-slate-500">// Level 1 through 4 screenshots...</div>
            <div className="text-sky-300">├── 📷 L5_01_Complete_Executive_Dashboard.png</div>
            <div className="text-sky-300">├── 📷 L5_02_Filtered_Dashboard_Electronics.png</div>
            <div className="text-sky-300">├── 📷 L5_03_KPI_Section_Focus.png</div>
            <div className="text-sky-300">└── 📷 L5_04_Product_Insights_Focus.png</div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Screenshots Saved</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your presentation images are safely stored. Next, let's export the entire dashboard as a professional PDF report and save the final Power BI file.
        </p>
      </div>
    </div>
  );
};

export default L5Step9Screenshots;

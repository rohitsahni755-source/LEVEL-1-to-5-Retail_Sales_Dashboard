import { LayoutGrid, CheckCircle2, AlignCenter, Layout } from 'lucide-react';

const L5Step6LayoutAndAlignment: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <LayoutGrid className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 6: Dashboard Layout & Alignment Review</h2>
          <p className="text-gray-500">Examine the full executive layout for flawless alignment, equal spacing, and professional white space</p>
        </div>
      </div>

      {/* Complete Dashboard Wireframe */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Layout className="h-5 w-5 mr-2 text-sky-600" />
          Full Executive Dashboard Structure & Proportions
        </h3>

        <div className="bg-[#F5F7FA] p-6 rounded-2xl border-2 border-slate-300 shadow-inner space-y-5 max-w-4xl mx-auto">
          
          {/* Title Banner */}
          <div className="bg-[#1F4E79] text-white p-4 rounded-xl shadow-sm flex items-center justify-between">
            <span className="font-bold text-lg tracking-wide">Retail Sales Performance Dashboard</span>
            <span className="text-xs bg-sky-500/30 px-3 py-1 rounded font-mono text-sky-200">100% Canvas Width</span>
          </div>

          {/* Slicers Row */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex space-x-3">
            <div className="flex-1 bg-slate-50 p-2 rounded border border-slate-200 text-center text-xs font-bold text-[#1F4E79]">
              Category Slicer (33.3%)
            </div>
            <div className="flex-1 bg-slate-50 p-2 rounded border border-slate-200 text-center text-xs font-bold text-[#1F4E79]">
              Store Name Slicer (33.3%)
            </div>
            <div className="flex-1 bg-slate-50 p-2 rounded border border-slate-200 text-center text-xs font-bold text-[#1F4E79]">
              Order Date Slicer (33.3%)
            </div>
          </div>

          {/* Section 1: KPI Cards */}
          <div>
            <p className="text-sm font-bold text-[#1F4E79] mb-2 tracking-wide">Key Performance Indicators</p>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white p-3 rounded-xl border-l-4 border-[#1F4E79] text-center shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase">Total Sales</p>
                <p className="text-lg font-bold text-[#1F4E79]">$86,904.50</p>
              </div>
              <div className="bg-white p-3 rounded-xl border-l-4 border-[#1F4E79] text-center shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase">Total Quantity</p>
                <p className="text-lg font-bold text-[#1F4E79]">858</p>
              </div>
              <div className="bg-white p-3 rounded-xl border-l-4 border-[#F39C12] text-center shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase">Total Products</p>
                <p className="text-lg font-bold text-[#1F4E79]">23</p>
              </div>
              <div className="bg-white p-3 rounded-xl border-l-4 border-[#F39C12] text-center shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase">Total Stores</p>
                <p className="text-lg font-bold text-[#1F4E79]">5</p>
              </div>
            </div>
          </div>

          {/* Section 2: Sales Analysis */}
          <div>
            <p className="text-sm font-bold text-[#1F4E79] mb-2 tracking-wide">Sales Analysis</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 h-28 flex flex-col justify-between shadow-sm">
                <div className="flex justify-between text-xs font-bold text-[#1F4E79]">
                  <span>Sales by Category (Bar Chart)</span>
                  <span className="text-slate-400">50% Width</span>
                </div>
                <div className="h-4 bg-slate-100 rounded overflow-hidden">
                  <div className="bg-[#1F4E79] h-full" style={{ width: '80%' }}></div>
                </div>
                <p className="text-[10px] text-slate-400 text-center">Equal top/bottom margins</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 h-28 flex flex-col justify-between shadow-sm">
                <div className="flex justify-between text-xs font-bold text-[#1F4E79]">
                  <span>Sales by Store (Column Chart)</span>
                  <span className="text-slate-400">50% Width</span>
                </div>
                <div className="flex items-end justify-around h-10">
                  <div className="w-4 bg-[#1F4E79] h-full"></div>
                  <div className="w-4 bg-[#1F4E79] h-4/5"></div>
                  <div className="w-4 bg-[#1F4E79] h-3/5"></div>
                  <div className="w-4 bg-[#1F4E79] h-2/5"></div>
                </div>
                <p className="text-[10px] text-slate-400 text-center">Aligned perfectly with Bar Chart</p>
              </div>
            </div>
          </div>

          {/* Section 3: Product Insights */}
          <div>
            <p className="text-sm font-bold text-[#1F4E79] mb-2 tracking-wide">Product Insights</p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 h-24 flex flex-col justify-between shadow-sm">
                <div className="flex justify-between text-xs font-bold text-[#1F4E79]">
                  <span>Top 10 Products by Sales</span>
                  <span className="text-slate-400">50% Width</span>
                </div>
                <div className="space-y-1">
                  <div className="h-2 bg-[#1F4E79] rounded w-full"></div>
                  <div className="h-2 bg-[#1F4E79] rounded w-4/5"></div>
                  <div className="h-2 bg-[#1F4E79] rounded w-3/5"></div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 h-24 flex flex-col justify-between shadow-sm">
                <div className="flex justify-between text-xs font-bold text-[#1F4E79]">
                  <span>Monthly Sales Trend (Line)</span>
                  <span className="text-slate-400">50% Width</span>
                </div>
                <div className="h-8 border-b border-slate-200 flex items-center justify-center text-xs font-bold text-[#F39C12]">
                  〰〰〰 Accent Orange Line 〰〰〰
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
              <div className="bg-[#D9EAF7] p-2 rounded flex justify-between text-xs font-bold text-[#1F4E79]">
                <span>Product Sales Table</span>
                <span>100% Width (Spans entire bottom)</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Alignment Verification Rules */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <AlignCenter className="h-5 w-5 mr-2 text-sky-600" />
          Pro-Tips for Pixel-Perfect Alignment
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-sky-200 space-y-2">
            <h4 className="font-bold text-sky-800 border-b pb-1">Using Format Tab in Ribbon</h4>
            <p>1. Select multiple visuals in a row by holding <kbd className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-mono">Ctrl</kbd> + Click.</p>
            <p>2. Go to <strong>Format tab → Align → Align top / Align bottom</strong> to ensure their vertical coordinates match exactly.</p>
            <p>3. Use <strong>Distribute horizontally</strong> to ensure equal spacing between slicers or KPI cards.</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-sky-200 space-y-2">
            <h4 className="font-bold text-sky-800 border-b pb-1">Preventing Visual Clutter</h4>
            <p>• <strong>White Space:</strong> Leave 16-24px of clear padding between major sections. Do not let visual borders touch or overlap.</p>
            <p>• <strong>Gridlines:</strong> Enable View → Gridlines and Snap to Grid for effortless professional spacing.</p>
            <p>• <strong>Aspect Ratios:</strong> Keep paired charts at identical heights for visual harmony.</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Layout Verified</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your dashboard is structurally balanced and visually harmonious. Next, let's verify visual interactions to ensure slicers filter all elements correctly.
        </p>
      </div>
    </div>
  );
};

export default L5Step6LayoutAndAlignment;

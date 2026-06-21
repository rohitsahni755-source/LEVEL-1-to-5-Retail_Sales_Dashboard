import { BarChart3, TrendingUp, Table, CheckCircle2, Award } from 'lucide-react';

const L5Step5ProductInsightsVisuals: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <Award className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 5: Build Product Insights Visuals</h2>
          <p className="text-gray-500">Add the Top 10 Products by Sales (Bar Chart), Monthly Sales Trend (Line Chart), and Product Sales Table</p>
        </div>
      </div>

      {/* Section 3 Heading */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Section 3: Product Insights
          </h3>
          <code className="text-xs bg-[#1F4E79] text-white px-2 py-1 rounded">Section Heading 3</code>
        </div>
        
        <p className="text-sm text-gray-600 mb-6">
          Insert a text box with the section heading <strong>"Product Insights"</strong> in 16-18pt bold #1F4E79 below your Sales Analysis charts. Below this heading, place the Top 10 Products bar chart and Monthly Sales Trend line chart side-by-side (50% width each), followed by a full-width Product Sales Table spanning the bottom of the dashboard.
        </p>

        {/* Charts Mockup Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          
          {/* Chart 1: Top 10 Products */}
          <div className="bg-[#F5F7FA] p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3 border-b border-slate-200 pb-2">
              <span className="font-bold text-sm text-[#1F4E79] flex items-center">
                <BarChart3 className="h-4 w-4 mr-1 text-[#1F4E79]" />
                Top 10 Products by Sales
              </span>
              <span className="text-[10px] bg-[#1F4E79] text-white px-2 py-0.5 rounded font-medium">Bar Chart</span>
            </div>
            
            {/* Top 10 mock */}
            <div className="space-y-2 py-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-700 font-medium truncate w-32">1. Standing Desk</span>
                <span className="text-[#1F4E79] font-bold">$27,500.00</span>
              </div>
              <div className="w-full bg-slate-200 h-3 rounded-r">
                <div className="bg-[#1F4E79] h-3 rounded-r" style={{ width: '100%' }}></div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-700 font-medium truncate w-32">2. LED Monitor 24"</span>
                <span className="text-[#1F4E79] font-bold">$15,990.00</span>
              </div>
              <div className="w-full bg-slate-200 h-3 rounded-r">
                <div className="bg-[#1F4E79] h-3 rounded-r" style={{ width: '58%' }}></div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-700 font-medium truncate w-32">3. Office Chair</span>
                <span className="text-[#1F4E79] font-bold">$8,750.00</span>
              </div>
              <div className="w-full bg-slate-200 h-3 rounded-r">
                <div className="bg-[#1F4E79] h-3 rounded-r" style={{ width: '32%' }}></div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1 font-mono">
              <p>• Y-axis: Product Name</p>
              <p>• X-axis: Total Sales</p>
              <p>• Filter pane: Top N → Top 10 by Total Sales</p>
              <p>• Fill Color: Primary Dark Blue (#1F4E79)</p>
            </div>
          </div>

          {/* Chart 2: Monthly Sales Trend */}
          <div className="bg-[#F5F7FA] p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3 border-b border-slate-200 pb-2">
              <span className="font-bold text-sm text-[#1F4E79] flex items-center">
                <TrendingUp className="h-4 w-4 mr-1 text-[#F39C12]" />
                Monthly Sales Trend
              </span>
              <span className="text-[10px] bg-[#F39C12] text-white px-2 py-0.5 rounded font-medium">Line Chart</span>
            </div>

            {/* Line Chart Mockup */}
            <div className="h-32 flex items-center justify-center py-2">
              <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                <line x1="20" y1="90" x2="280" y2="90" stroke="#cbd5e1" strokeWidth="1" />
                <polyline
                  fill="none"
                  stroke="#F39C12"
                  strokeWidth="3"
                  points="20,80 70,20 120,75 170,10 220,60 280,45"
                />
                <circle cx="20" cy="80" r="4" fill="#F39C12" />
                <circle cx="70" cy="20" r="4" fill="#F39C12" />
                <circle cx="120" cy="75" r="4" fill="#F39C12" />
                <circle cx="170" cy="10" r="4" fill="#F39C12" />
                <circle cx="220" cy="60" r="4" fill="#F39C12" />
                <circle cx="280" cy="45" r="4" fill="#F39C12" />
              </svg>
            </div>

            <div className="flex justify-between text-[10px] font-semibold text-slate-500 px-2 mt-1">
              <span>Jan 15</span>
              <span>Jan 17</span>
              <span>Jan 19</span>
              <span>Jan 21</span>
              <span>Jan 24</span>
              <span>Jan 27</span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1 font-mono">
              <p>• X-axis: Order Date</p>
              <p>• Y-axis: Total Sales</p>
              <p>• Line Color: Accent Orange (#F39C12)</p>
              <p>• Tooltips: Quantity Sold, Number of Orders</p>
            </div>
          </div>

        </div>

        {/* Table Mockup */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-4 bg-[#1F4E79] text-white flex items-center justify-between">
            <span className="font-bold text-sm flex items-center">
              <Table className="h-4 w-4 mr-2 text-[#D9EAF7]" />
              Product Sales Table (Full Granularity Detail)
            </span>
            <span className="text-xs bg-[#D9EAF7] text-[#1F4E79] px-2 py-0.5 rounded font-bold">Table Visual</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#D9EAF7] text-[#1F4E79] border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left font-bold text-xs uppercase">Product Name</th>
                  <th className="px-4 py-3 text-left font-bold text-xs uppercase">Category</th>
                  <th className="px-4 py-3 text-right font-bold text-xs uppercase">Quantity Sold</th>
                  <th className="px-4 py-3 text-right font-bold text-xs uppercase">Total Sales</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-4 py-2.5 font-medium">Standing Desk</td>
                  <td className="px-4 py-2.5 text-slate-500">Furniture</td>
                  <td className="px-4 py-2.5 text-right font-mono">11</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-[#1F4E79]">$27,500.00</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-2.5 font-medium">LED Monitor 24"</td>
                  <td className="px-4 py-2.5 text-slate-500">Electronics</td>
                  <td className="px-4 py-2.5 text-right font-mono">10</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-[#1F4E79]">$15,990.00</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium">Office Chair</td>
                  <td className="px-4 py-2.5 text-slate-500">Furniture</td>
                  <td className="px-4 py-2.5 text-right font-mono">35</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-[#1F4E79]">$8,750.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-slate-50 p-3 text-xs text-slate-500 text-center border-t border-slate-200">
            Scrollable Table in Power BI showing all 23 cleaned products. Formatted with Light Blue header (#D9EAF7).
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">All Visual Elements Placed</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          You have successfully created all required elements: 3 Slicers, 4 KPI cards, 4 Charts, and 1 Table. Next, let's analyze the complete layout and alignment to guarantee a flawless presentation.
        </p>
      </div>
    </div>
  );
};

export default L5Step5ProductInsightsVisuals;

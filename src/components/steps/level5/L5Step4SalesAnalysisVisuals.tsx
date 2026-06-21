import { BarChart3, BarChart2, CheckCircle2 } from 'lucide-react';

const L5Step4SalesAnalysisVisuals: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <BarChart3 className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 4: Build Sales Analysis Visuals</h2>
          <p className="text-gray-500">Arrange the Sales by Category (Bar Chart) and Sales by Store (Column Chart) in a balanced middle section</p>
        </div>
      </div>

      {/* Section Heading */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Section 2: Sales Analysis
          </h3>
          <code className="text-xs bg-[#1F4E79] text-white px-2 py-1 rounded">Section Heading 2</code>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Add a section header text box titled <strong>"Sales Analysis"</strong> in 16-18pt bold #1F4E79 below your KPI cards. Below this heading, place two charts side-by-side, occupying 50% width each for perfect balance.
        </p>

        {/* Charts Mockup Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Chart 1: Sales by Category */}
          <div className="bg-[#F5F7FA] p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3 border-b border-slate-200 pb-2">
              <span className="font-bold text-sm text-[#1F4E79]">Sales by Product Category</span>
              <span className="text-[10px] bg-[#1F4E79] text-white px-2 py-0.5 rounded font-medium">Bar Chart</span>
            </div>
            
            {/* Mockup horizontal bars */}
            <div className="space-y-3 py-2">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Electronics</span>
                  <span className="text-[#1F4E79] font-bold">$39,254.50</span>
                </div>
                <div className="w-full bg-slate-200 h-5 rounded-r">
                  <div className="bg-[#1F4E79] h-5 rounded-r" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Furniture</span>
                  <span className="text-[#1F4E79] font-bold">$32,100.00</span>
                </div>
                <div className="w-full bg-slate-200 h-5 rounded-r">
                  <div className="bg-[#1F4E79] h-5 rounded-r" style={{ width: '68%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Stationery</span>
                  <span className="text-[#1F4E79] font-bold">$15,550.00</span>
                </div>
                <div className="w-full bg-slate-200 h-5 rounded-r">
                  <div className="bg-[#1F4E79] h-5 rounded-r" style={{ width: '35%' }}></div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1 font-mono">
              <p>• Y-axis: Category</p>
              <p>• X-axis: Total Sales (Sum)</p>
              <p>• Sort: Total Sales (Descending)</p>
              <p>• Data labels: On (Outside end)</p>
            </div>
          </div>

          {/* Chart 2: Sales by Store */}
          <div className="bg-[#F5F7FA] p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3 border-b border-slate-200 pb-2">
              <span className="font-bold text-sm text-[#1F4E79]">Sales by Store</span>
              <span className="text-[10px] bg-[#F39C12] text-white px-2 py-0.5 rounded font-medium">Column Chart</span>
            </div>

            {/* Mockup vertical columns */}
            <div className="flex items-end justify-around h-32 pt-4 border-b border-slate-300">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-[#1F4E79] mb-1">$18.8K</span>
                <div className="w-7 bg-[#1F4E79] rounded-t" style={{ height: '100px' }}></div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-[#1F4E79] mb-1">$16.3K</span>
                <div className="w-7 bg-[#1F4E79] rounded-t" style={{ height: '88px' }}></div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-[#1F4E79] mb-1">$15.5K</span>
                <div className="w-7 bg-[#1F4E79] rounded-t" style={{ height: '82px' }}></div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-[#1F4E79] mb-1">$12.6K</span>
                <div className="w-7 bg-[#1F4E79] rounded-t" style={{ height: '65px' }}></div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-[#1F4E79] mb-1">$6.8K</span>
                <div className="w-7 bg-[#1F4E79] rounded-t" style={{ height: '35px' }}></div>
              </div>
            </div>

            <div className="flex justify-around mt-1 text-[10px] font-semibold text-slate-600 truncate">
              <span className="w-12 text-center truncate">TechMart</span>
              <span className="w-12 text-center truncate">Modern</span>
              <span className="w-12 text-center truncate">Electro</span>
              <span className="w-12 text-center truncate">Office Pro</span>
              <span className="w-12 text-center truncate">Paper Pen</span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1 font-mono">
              <p>• X-axis: Store Name</p>
              <p>• Y-axis: Total Sales (Sum)</p>
              <p>• Sort: Total Sales (Descending)</p>
              <p>• Data labels: On (Auto units)</p>
            </div>
          </div>

        </div>
      </div>

      {/* Formatting Standard check */}
      <div className="bg-gradient-to-br from-sky-50 to-slate-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <BarChart2 className="h-5 w-5 mr-2 text-[#1F4E79]" />
          Visual Formatting Verification
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 space-y-2">
            <h4 className="font-bold text-[#1F4E79] border-b pb-1">Sales by Category (Bar)</h4>
            <p>✓ <strong>Bars Fill:</strong> Primary Dark Blue <code className="bg-slate-100 px-1 rounded text-[#1F4E79]">#1F4E79</code></p>
            <p>✓ <strong>Data labels:</strong> Turn ON, Position: Outside end, Font size 10pt</p>
            <p>✓ <strong>Tooltips well:</strong> Add Quantity Sold and Store Name for extra detail</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 space-y-2">
            <h4 className="font-bold text-[#1F4E79] border-b pb-1">Sales by Store (Column)</h4>
            <p>✓ <strong>Columns Fill:</strong> Primary Dark Blue <code className="bg-slate-100 px-1 rounded text-[#1F4E79]">#1F4E79</code></p>
            <p>✓ <strong>Data labels:</strong> Turn ON, Position: Outside end, Format Currency</p>
            <p>✓ <strong>Tooltips well:</strong> Add Region and Quantity Sold</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Sales Analysis Section Complete</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          These two charts provide the primary comparative views for your stakeholders. Next, let's create the final section: Product Insights (Top 10 Products, Monthly Trend, and Product Sales Table).
        </p>
      </div>
    </div>
  );
};

export default L5Step4SalesAnalysisVisuals;

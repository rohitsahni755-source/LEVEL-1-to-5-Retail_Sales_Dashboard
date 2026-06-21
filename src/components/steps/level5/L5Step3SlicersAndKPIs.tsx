import { Filter, Target, CheckCircle2, DollarSign, Package, ShoppingBag, Store, Calendar } from 'lucide-react';

const L5Step3SlicersAndKPIs: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <Filter className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 3: Place Slicers & KPI Cards</h2>
          <p className="text-gray-500">Arrange interactive filters and top-level executive metrics at the top of the canvas</p>
        </div>
      </div>

      {/* Slicers Section */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Filter className="h-5 w-5 mr-2 text-sky-600" />
          Slicer Placement (Category, Store Name, Order Date)
        </h3>
        
        <p className="text-sm text-gray-600 mb-4">
          Place three slicers directly beneath the title banner. This gives users immediate access to filter the entire executive dashboard by product category, store location, or custom date ranges.
        </p>

        <div className="bg-[#F5F7FA] p-4 rounded-xl border border-slate-200 mb-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Slicers Header Layout Bar</p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#1F4E79] uppercase">Category</span>
                <span className="text-[10px] bg-[#D9EAF7] text-[#1F4E79] px-2 py-0.5 rounded font-bold">Dropdown</span>
              </div>
              <p className="text-xs text-slate-600 border border-slate-200 rounded p-1.5 bg-slate-50 flex justify-between items-center">
                <span>All (Electronics, Furniture...)</span>
                <span className="text-[10px]">▼</span>
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#1F4E79] uppercase">Store Name</span>
                <span className="text-[10px] bg-[#D9EAF7] text-[#1F4E79] px-2 py-0.5 rounded font-bold">Dropdown</span>
              </div>
              <p className="text-xs text-slate-600 border border-slate-200 rounded p-1.5 bg-slate-50 flex justify-between items-center">
                <span>All Stores (TechMart...)</span>
                <span className="text-[10px]">▼</span>
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#1F4E79] uppercase">Order Date</span>
                <span className="text-[10px] bg-[#F39C12] text-white px-2 py-0.5 rounded font-bold">Between</span>
              </div>
              <div className="flex items-center justify-between space-x-1 text-xs text-slate-600 border border-slate-200 rounded p-1 bg-slate-50">
                <Calendar className="h-3 w-3 text-[#1F4E79]" />
                <span className="text-[11px]">2024-01-15</span>
                <span>-</span>
                <span className="text-[11px]">2024-01-27</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-sm text-slate-600 space-y-1">
          <p>• <strong>Formatting:</strong> Slicer settings → Selection → Turn on "Show 'Select all' option"</p>
          <p>• <strong>Visual border:</strong> Add a subtle rounded border (radius 4-8px) for clean separation</p>
        </div>
      </div>

      {/* KPI Cards Section */}
      <div className="bg-gradient-to-br from-slate-50 to-sky-50 rounded-2xl p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Target className="h-5 w-5 mr-2 text-[#1F4E79]" />
            Section 1: Key Performance Indicators (KPI Cards)
          </h3>
          <code className="text-xs bg-[#1F4E79] text-white px-2 py-1 rounded">Section Heading 1</code>
        </div>

        <p className="text-sm text-gray-600 mb-4">
          Directly below the slicers, add a text box with the section heading <strong>"Key Performance Indicators"</strong> in bold #1F4E79. Then, arrange four KPI cards horizontally in a balanced grid.
        </p>

        {/* Mockup of KPI row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {/* Card 1 */}
          <div className="bg-white p-4 rounded-xl border-l-4 border-[#1F4E79] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Sales</span>
              <div className="p-1 bg-[#D9EAF7] rounded text-[#1F4E79]">
                <DollarSign className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[#1F4E79] tracking-tight">$86,904.50</p>
            <p className="text-[11px] text-slate-400 mt-1">Sum of Sales Amount</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-4 rounded-xl border-l-4 border-[#1F4E79] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Quantity Sold</span>
              <div className="p-1 bg-[#D9EAF7] rounded text-[#1F4E79]">
                <Package className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[#1F4E79] tracking-tight">858</p>
            <p className="text-[11px] text-slate-400 mt-1">Sum of Quantity Sold</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-4 rounded-xl border-l-4 border-[#F39C12] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Products</span>
              <div className="p-1 bg-amber-100 rounded text-[#F39C12]">
                <ShoppingBag className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[#1F4E79] tracking-tight">23</p>
            <p className="text-[11px] text-amber-600 font-medium mt-1">Count Distinct</p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-4 rounded-xl border-l-4 border-[#F39C12] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Stores</span>
              <div className="p-1 bg-amber-100 rounded text-[#F39C12]">
                <Store className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[#1F4E79] tracking-tight">5</p>
            <p className="text-[11px] text-amber-600 font-medium mt-1">Count Distinct</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 text-sm text-slate-600 space-y-2">
          <p className="font-semibold text-slate-800">Card Formatting Check:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Ensure <strong>Total Sales</strong> is formatted as Currency ($) with 2 decimal places.</li>
            <li>Verify <strong>Total Products</strong> and <strong>Total Stores</strong> use <strong>Count (Distinct)</strong> to avoid showing total rows (23).</li>
            <li>Set Callout value font size to 28-32pt in bold Primary Dark Blue <code className="bg-slate-100 px-1 rounded text-[#1F4E79]">#1F4E79</code>.</li>
            <li>Set card background to white with a subtle shadow or Light Blue <code className="bg-slate-100 px-1 rounded text-[#D9EAF7]">#D9EAF7</code> accent fill.</li>
          </ul>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Top Half Structured</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Slicers and KPI cards provide a perfect executive overview. Next, let's move to the middle section: Sales Analysis (Sales by Category Bar Chart & Sales by Store Column Chart).
        </p>
      </div>
    </div>
  );
};

export default L5Step3SlicersAndKPIs;

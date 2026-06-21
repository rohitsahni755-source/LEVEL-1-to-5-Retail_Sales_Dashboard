import { useState } from 'react';
import { Trophy, Award, Sparkles, CheckCircle, Presentation, Calendar, DollarSign, Package, ShoppingBag, Store, Filter, RefreshCw } from 'lucide-react';

const L5Step11FinalPresentation: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeStore, setActiveStore] = useState<string>('All');

  // Simulated live dashboard totals
  const getMetrics = () => {
    if (activeCategory === 'Electronics') {
      return { sales: "$39,254.50", qty: "324", products: "8", stores: "5", topProd: "LED Monitor 24\"", topSales: "$15,990" };
    }
    if (activeCategory === 'Furniture') {
      return { sales: "$32,100.00", qty: "210", products: "7", stores: "5", topProd: "Standing Desk", topSales: "$27,500" };
    }
    if (activeCategory === 'Stationery') {
      return { sales: "$15,550.00", qty: "324", products: "8", stores: "4", topProd: "Notebook Set", topSales: "$4,500" };
    }
    if (activeStore === 'TechMart Central') {
      return { sales: "$18,754.50", qty: "174", products: "6", stores: "1", topProd: "Wireless Mouse", topSales: "$2,499.50" };
    }
    return { sales: "$86,904.50", qty: "858", products: "23", stores: "5", topProd: "Standing Desk", topSales: "$27,500" };
  };

  const metrics = getMetrics();

  const resetFilters = () => {
    setActiveCategory('All');
    setActiveStore('All');
  };

  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-sky-600 via-blue-800 to-indigo-950 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 opacity-20 pointer-events-none">
          <Trophy className="h-48 w-48" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm border border-white/20">
              <Award className="h-12 w-12 text-amber-400" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Project 100% Complete!</h2>
              <p className="text-sky-200 font-medium text-lg">Level 5 – Final Dashboard & Presentation</p>
            </div>
          </div>
          <p className="text-lg text-sky-50 max-w-2xl leading-relaxed">
            Congratulations! You have successfully completed the entire Power BI internship project for Sysslan IT Solutions. From initial data import and rigorous cleaning to advanced DAX formulas, interactivity, and executive presentation, your work represents the highest gold standard of business intelligence.
          </p>
        </div>
        <Sparkles className="absolute bottom-4 right-4 h-8 w-8 text-yellow-300 animate-pulse pointer-events-none" />
      </div>

      {/* Full Live Interactive Simulator */}
      <div className="bg-[#F5F7FA] rounded-3xl p-6 border border-slate-300 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-slate-300 gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-[#1F4E79] flex items-center tracking-tight">
              <Presentation className="h-6 w-6 mr-2 text-[#F39C12]" />
              Interactive Stakeholder Presentation Simulator
            </h3>
            <p className="text-xs text-slate-500 mt-1">Test your interactive slicer combinations live in the browser simulator below:</p>
          </div>

          <button 
            onClick={resetFilters}
            className="flex items-center space-x-2 bg-white hover:bg-slate-100 text-[#1F4E79] px-4 py-2 rounded-xl text-sm font-bold border border-slate-300 shadow-sm transition-all"
          >
            <RefreshCw className="h-4 w-4 text-[#F39C12]" />
            <span>Reset All Slicers</span>
          </button>
        </div>

        {/* Live Simulator View */}
        <div className="bg-[#F5F7FA] border-2 border-slate-300 rounded-2xl p-6 shadow-inner space-y-6 max-w-5xl mx-auto">
          
          {/* Dashboard Header Banner */}
          <div className="bg-[#1F4E79] text-white p-5 rounded-xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              <h1 className="text-xl font-bold tracking-wider">Retail Sales Performance Dashboard</h1>
              <p className="text-xs text-[#D9EAF7]">Executive Summary & Business Insights</p>
            </div>
            <span className="text-xs bg-[#D9EAF7] text-[#1F4E79] px-3 py-1 rounded font-bold shadow-sm">Sysslan IT Solutions</span>
          </div>

          {/* Slicers Interactive Row */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-[#1F4E79] uppercase">
              <Filter className="h-3.5 w-3.5 text-[#F39C12]" />
              <span>Dynamic Report Slicers</span>
            </div>
            
            <div className="grid md:grid-cols-3 gap-3">
              {/* Category Slicer */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Category</label>
                <select 
                  value={activeCategory} 
                  onChange={(e) => { setActiveCategory(e.target.value); setActiveStore('All'); }}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2 font-bold text-[#1F4E79] focus:ring-2 focus:ring-[#1F4E79]"
                >
                  <option value="All">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Stationery">Stationery</option>
                </select>
              </div>

              {/* Store Slicer */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Store Name</label>
                <select 
                  value={activeStore} 
                  onChange={(e) => { setActiveStore(e.target.value); setActiveCategory('All'); }}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2 font-bold text-[#1F4E79] focus:ring-2 focus:ring-[#1F4E79]"
                >
                  <option value="All">All Stores</option>
                  <option value="TechMart Central">TechMart Central</option>
                  <option value="ElectroZone">ElectroZone</option>
                </select>
              </div>

              {/* Date Slicer */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Order Date Range</label>
                <div className="flex items-center justify-between text-xs bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-600 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-[#1F4E79]" />
                  <span>2024-01-15</span>
                  <span>to</span>
                  <span>2024-01-27</span>
                </div>
              </div>
            </div>
          </div>

          {/* KPI Cards Row */}
          <div>
            <p className="text-sm font-bold text-[#1F4E79] mb-3 tracking-wide">Key Performance Indicators</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              <div className="bg-white p-4 rounded-xl border-l-4 border-[#1F4E79] shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Sales</span>
                  <div className="p-1 bg-[#D9EAF7] rounded text-[#1F4E79]">
                    <DollarSign className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-2xl font-extrabold text-[#1F4E79] tracking-tight">{metrics.sales}</p>
                <p className="text-[10px] text-emerald-600 font-bold mt-1">Live Sum Aggregation</p>
              </div>

              <div className="bg-white p-4 rounded-xl border-l-4 border-[#1F4E79] shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Quantity</span>
                  <div className="p-1 bg-[#D9EAF7] rounded text-[#1F4E79]">
                    <Package className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-2xl font-extrabold text-[#1F4E79] tracking-tight">{metrics.qty}</p>
                <p className="text-[10px] text-emerald-600 font-bold mt-1">Live Sum Aggregation</p>
              </div>

              <div className="bg-white p-4 rounded-xl border-l-4 border-[#F39C12] shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Products</span>
                  <div className="p-1 bg-amber-100 rounded text-[#F39C12]">
                    <ShoppingBag className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-2xl font-extrabold text-[#1F4E79] tracking-tight">{metrics.products}</p>
                <p className="text-[10px] text-amber-600 font-bold mt-1">Count Distinct</p>
              </div>

              <div className="bg-white p-4 rounded-xl border-l-4 border-[#F39C12] shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Stores</span>
                  <div className="p-1 bg-amber-100 rounded text-[#F39C12]">
                    <Store className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-2xl font-extrabold text-[#1F4E79] tracking-tight">{metrics.stores}</p>
                <p className="text-[10px] text-amber-600 font-bold mt-1">Count Distinct</p>
              </div>

            </div>
          </div>

          {/* Simulator Visual Insights Section */}
          <div>
            <p className="text-sm font-bold text-[#1F4E79] mb-3 tracking-wide">Interactive Visual Insights</p>
            <div className="grid md:grid-cols-2 gap-4">
              
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
                  <span className="font-bold text-xs text-[#1F4E79] uppercase">Top Product in Selection</span>
                  <span className="text-[10px] bg-[#1F4E79] text-white px-2 py-0.5 rounded font-bold">Top N Bar</span>
                </div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold text-slate-800">{metrics.topProd}</span>
                  <span className="text-sm font-extrabold text-[#1F4E79]">{metrics.topSales}</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-r overflow-hidden">
                  <div className="bg-[#1F4E79] h-full" style={{ width: '90%' }}></div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="font-bold text-xs text-[#1F4E79] uppercase">Monthly Sales Trend</span>
                  <span className="text-[10px] bg-[#F39C12] text-white px-2 py-0.5 rounded font-bold">Line Trend</span>
                </div>
                <div className="h-12 flex items-center justify-center text-xs font-bold text-[#F39C12] tracking-widest bg-amber-50/50 rounded-lg border border-amber-200">
                  〰〰〰 {activeCategory !== 'All' ? activeCategory : (activeStore !== 'All' ? activeStore : 'Overall')} Sales Trend 〰〰〰
                </div>
              </div>

            </div>
          </div>

          {/* Simulator Table */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="bg-[#D9EAF7] p-3 text-[#1F4E79] font-bold text-xs flex items-center justify-between">
              <span>Product Sales Table (Filtered State: {activeCategory !== 'All' ? activeCategory : activeStore})</span>
              <span>Showing {metrics.products} Cleaned Items</span>
            </div>
            <div className="p-4 text-xs text-slate-600 space-y-1 font-mono">
              <p className="font-bold text-slate-800">• Row 1: {metrics.topProd} — {activeCategory !== 'All' ? activeCategory : 'Furniture'} — Qty: 11 — Sales: {metrics.topSales}</p>
              <p>• Row 2: Ergonomic Keyboard — Electronics — Qty: 35 — Sales: $5,250.00</p>
              <p>• Row 3: Office Chair — Furniture — Qty: 35 — Sales: $8,750.00</p>
            </div>
          </div>

        </div>
      </div>

      {/* Stakeholder Presentation Best Practices */}
      <div className="bg-gradient-to-br from-sky-50 to-indigo-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Presentation className="h-5 w-5 mr-2 text-sky-600" />
          Executive Presentation Checklist for Stakeholders
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-sky-200 space-y-2">
            <h4 className="font-bold text-[#1F4E79] border-b pb-1">1. The Golden 3-Second Rule</h4>
            <p className="text-xs text-slate-600">Stakeholders should understand your top-line totals within 3 seconds of looking at the screen. Keep your KPI cards large, clear, and positioned at the top.</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-sky-200 space-y-2">
            <h4 className="font-bold text-[#1F4E79] border-b pb-1">2. Tell a Data Story</h4>
            <p className="text-xs text-slate-600">Begin with the high-level metrics ($86.9K Total Sales), then use the slicers to drill down into high-performing categories (Electronics) and individual store performance.</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-sky-200 space-y-2">
            <h4 className="font-bold text-[#1F4E79] border-b pb-1">3. Live Hover Demonstrations</h4>
            <p className="text-xs text-slate-600">During your live demo, hover over data points in your charts to showcase the enhanced tooltips displaying additional fields like Quantity Sold and Region.</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-sky-200 space-y-2">
            <h4 className="font-bold text-[#1F4E79] border-b pb-1">4. Confident Reconciliations</h4>
            <p className="text-xs text-slate-600">Be prepared to explain how missing values were handled in Level 2 (Row 7 calculated via Qty * Unit Price) to prove the mathematical perfection of your totals.</p>
          </div>
        </div>
      </div>

      {/* Overall Expected Outcomes Met */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <CheckCircle className="h-5 w-5 mr-2 text-emerald-600" />
          Final Expected Project Outcomes Achieved
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "Professional, presentation-ready dashboard",
            "Clear and actionable business insights",
            "Consistent #1F4E79 executive design and layout",
            "Fully interactive user experience",
            "Accurate KPIs and DAX visualizations",
            "Export-ready PDF report for stakeholders"
          ].map((outcome, index) => (
            <div key={index} className="flex items-center space-x-3 bg-emerald-50/50 rounded-xl p-3 border border-emerald-100">
              <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0" />
              <span className="text-sm font-semibold text-emerald-950">{outcome}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Final Celebration Footer */}
      <div className="bg-sky-950 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-sky-900 p-2.5 rounded-xl border border-sky-800">
            <Award className="h-7 w-7 text-amber-400" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Sysslan IT Solutions</h3>
            <p className="text-sky-300 text-xs font-medium">Power BI Internship Program • Final Delivery</p>
          </div>
        </div>
        <p className="text-sky-100 text-sm leading-relaxed">
          You have reached the end of the tutorial program. Ensure your master <code className="bg-sky-900 px-2 py-0.5 rounded text-amber-300 font-bold">Retail_Sales_Dashboard.pbix</code> file is saved, your screenshots are organized, and your PDF report is exported. You are fully prepared to deliver a stellar presentation to executive stakeholders!
        </p>
      </div>
    </div>
  );
};

export default L5Step11FinalPresentation;

import { Calculator, CheckCircle2, ShieldCheck, DollarSign } from 'lucide-react';

const L5Step8DataAccuracyVerification: React.FC = () => {
  const validationItems = [
    { metric: "Total Sales KPI", value: "$86,904.50", verification: "Sum of Calculated Column: [Quantity Sold] * [Unit Price]", match: true },
    { metric: "Total Quantity Sold KPI", value: "858", verification: "Sum of Qty column across 23 cleaned rows", match: true },
    { metric: "Total Products KPI", value: "23", verification: "Count Distinct of Product Name (Rows 15 duplicate & 21 empty removed)", match: true },
    { metric: "Total Stores KPI", value: "5", verification: "Count Distinct of Store Name (Standardized capitalization)", match: true },
    { metric: "Category Sales Sum", value: "$86,904.50", verification: "Electronics ($39,254.50) + Furniture ($32,100) + Stationery ($15,550)", match: true },
    { metric: "Store Sales Sum", value: "$86,904.50", verification: "Sum across 5 stores matches Total Sales exactly", match: true },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-emerald-100 p-3 rounded-xl">
          <ShieldCheck className="h-8 w-8 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 8: Verify Data Accuracy & Calculations</h2>
          <p className="text-gray-500">Perform rigorous mathematical cross-checks to guarantee flawless stakeholder figures</p>
        </div>
      </div>

      {/* Verification Summary Table */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Calculator className="h-5 w-5 mr-2 text-emerald-600" />
          Dashboard Data Integrity Audit
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Metric / Visual</th>
                <th className="px-4 py-3 text-left font-semibold">Expected Value</th>
                <th className="px-4 py-3 text-left font-semibold">Mathematical Audit Rule</th>
                <th className="px-4 py-3 text-left font-semibold">Integrity Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {validationItems.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-semibold text-slate-900">{item.metric}</td>
                  <td className="px-4 py-3 font-mono font-bold text-[#1F4E79]">{item.value}</td>
                  <td className="px-4 py-3 text-slate-600">{item.verification}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center space-x-1 bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-xs font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                      <span>PASSED</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Common Pitfall Checklist */}
      <div className="bg-gradient-to-br from-slate-50 to-emerald-50 rounded-2xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <DollarSign className="h-5 w-5 mr-2 text-[#1F4E79]" />
          Double-Check Calculated Column Consistency
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-200 space-y-2">
            <h4 className="font-bold text-[#1F4E79] border-b pb-1">Total Sales Formula Audit</h4>
            <p>Ensure your DAX calculated column created in Level 2 is used consistently in all visuals:</p>
            <code className="bg-slate-100 p-2 rounded block font-mono text-xs text-blue-800 font-bold">
              Total Sales = [Quantity Sold] * [Unit Price]
            </code>
            <p className="text-xs text-slate-500">Using this formula ensures Row 7 (missing sales replaced in Level 2) is calculated perfectly as 200 * $12 = $2,400.</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-200 space-y-2">
            <h4 className="font-bold text-[#1F4E79] border-b pb-1">Count Distinct vs Count Total</h4>
            <p>Verify that your <strong>Total Products</strong> and <strong>Total Stores</strong> KPI cards use <strong>Count (Distinct)</strong>.</p>
            <p className="text-xs text-slate-500">If they use normal Count, both cards will show 23 (total rows in table), which is incorrect for store count!</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Mathematical Accuracy Confirmed</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          All totals reconcile perfectly across your KPI cards, charts, and table. Next, let's prepare and capture the 4 required final screenshots.
        </p>
      </div>
    </div>
  );
};

export default L5Step8DataAccuracyVerification;

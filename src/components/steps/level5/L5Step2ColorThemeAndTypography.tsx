import { Palette, CheckCircle2, Type, Layers } from 'lucide-react';

const L5Step2ColorThemeAndTypography: React.FC = () => {
  const themeColors = [
    { label: "Primary (Dark Blue)", hex: "#1F4E79", usage: "Header banner, primary visual titles, main column/bar fill", textColor: "text-white" },
    { label: "Secondary (Light Blue)", hex: "#D9EAF7", usage: "KPI card backgrounds, secondary table headers, tooltips", textColor: "text-slate-800" },
    { label: "Accent (Orange)", hex: "#F39C12", usage: "Trend line color, top product highlights, active slicer tabs", textColor: "text-white" },
    { label: "Background (Light Gray)", hex: "#F5F7FA", usage: "Dashboard canvas background, neutral card borders", textColor: "text-slate-800" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <Palette className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 2: Apply Official Color Theme & Typography</h2>
          <p className="text-gray-500">Ensure extreme design consistency using the recommended executive palette</p>
        </div>
      </div>

      {/* Official Palette Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Layers className="h-5 w-5 mr-2 text-sky-600" />
          Recommended Executive Color Palette
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          {themeColors.map((color, index) => (
            <div key={index} className="rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div 
                className={`p-4 flex items-center justify-between ${color.textColor}`}
                style={{ backgroundColor: color.hex }}
              >
                <span className="font-bold text-sm tracking-wide">{color.label}</span>
                <code className="bg-black/10 px-2 py-1 rounded font-mono text-xs font-semibold">{color.hex}</code>
              </div>
              <div className="p-4 bg-white">
                <p className="text-xs font-semibold text-gray-400 uppercase mb-1">Recommended Usage</p>
                <p className="text-sm text-gray-600">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How to Custom Theme in Power BI */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Palette className="h-5 w-5 mr-2 text-sky-600" />
          Apply Palette Globally in Power BI Desktop
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3 bg-white rounded-xl p-4 shadow-sm">
            <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</span>
            <div>
              <p className="font-medium text-gray-800">Navigate to the View tab in the ribbon</p>
              <p className="text-sm text-gray-500">Look for the Themes gallery section</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 bg-white rounded-xl p-4 shadow-sm">
            <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</span>
            <div>
              <p className="font-medium text-gray-800">Click the dropdown arrow and select "Customize current theme"</p>
              <p className="text-sm text-gray-500">This opens the theme configuration dialog</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 bg-white rounded-xl p-4 shadow-sm">
            <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</span>
            <div>
              <p className="font-medium text-gray-800">Enter custom hex codes under Colors</p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-gray-600 font-mono">
                <div className="bg-slate-50 p-2 rounded border border-slate-200">Color 1: #1F4E79</div>
                <div className="bg-slate-50 p-2 rounded border border-slate-200">Color 2: #F39C12</div>
                <div className="bg-slate-50 p-2 rounded border border-slate-200">Color 3: #D9EAF7</div>
                <div className="bg-slate-50 p-2 rounded border border-slate-200">Background: #F5F7FA</div>
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 bg-white rounded-xl p-4 shadow-sm">
            <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-sm">4</span>
            <div>
              <p className="font-medium text-gray-800">Click Apply</p>
              <p className="text-sm text-gray-500">All new visuals will automatically inherit these professional brand colors</p>
            </div>
          </div>
        </div>
      </div>

      {/* Typography Hierarchy */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Type className="h-5 w-5 mr-2 text-blue-600" />
          Consistent Typography Hierarchy
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Element</th>
                <th className="px-4 py-3 text-left font-semibold">Font Family</th>
                <th className="px-4 py-3 text-left font-semibold">Size</th>
                <th className="px-4 py-3 text-left font-semibold">Weight</th>
                <th className="px-4 py-3 text-left font-semibold">Color</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">Dashboard Title</td>
                <td className="px-4 py-3 font-mono">Segoe UI / DIN</td>
                <td className="px-4 py-3 font-mono">24pt - 28pt</td>
                <td className="px-4 py-3">Semibold</td>
                <td className="px-4 py-3 font-mono text-white bg-[#1F4E79] rounded font-bold">White (#FFFFFF)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">Section Headings</td>
                <td className="px-4 py-3 font-mono">Segoe UI</td>
                <td className="px-4 py-3 font-mono">16pt - 18pt</td>
                <td className="px-4 py-3">Bold</td>
                <td className="px-4 py-3 font-mono text-[#1F4E79] font-bold">#1F4E79</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">Visual Titles</td>
                <td className="px-4 py-3 font-mono">Segoe UI</td>
                <td className="px-4 py-3 font-mono">14pt</td>
                <td className="px-4 py-3">Semibold</td>
                <td className="px-4 py-3 font-mono text-[#1F4E79] font-bold">#1F4E79</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">KPI Values</td>
                <td className="px-4 py-3 font-mono">Segoe UI Semibold</td>
                <td className="px-4 py-3 font-mono">28pt - 32pt</td>
                <td className="px-4 py-3">Bold</td>
                <td className="px-4 py-3 font-mono text-[#1F4E79] font-bold">#1F4E79</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">Data Labels / Axes</td>
                <td className="px-4 py-3 font-mono">Segoe UI</td>
                <td className="px-4 py-3 font-mono">9pt - 10pt</td>
                <td className="px-4 py-3">Regular</td>
                <td className="px-4 py-3 font-mono text-slate-700">#333333 / Auto</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Brand Standards Enforced</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          By applying this theme globally or setting it explicitly on each visual, your dashboard will achieve a cohesive, top-tier executive feel. Let's start building the visuals with Slicers and KPI Cards.
        </p>
      </div>
    </div>
  );
};

export default L5Step2ColorThemeAndTypography;

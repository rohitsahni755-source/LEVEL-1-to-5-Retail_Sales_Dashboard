import { FileText, CheckCircle2, Save, FolderTree, Download } from 'lucide-react';

const L5Step10ExportAndOrganize: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <FileText className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 10: Export to PDF & Organize Files</h2>
          <p className="text-gray-500">Generate a high-fidelity PDF report for stakeholder presentation and review final directory structure</p>
        </div>
      </div>

      {/* Export to PDF Instructions */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Download className="h-5 w-5 mr-2 text-sky-600" />
          Export Dashboard as a PDF Report
        </h3>
        
        <div className="space-y-4 text-sm text-gray-700">
          <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</span>
            <div>
              <p className="font-bold text-slate-900">Prepare Page State</p>
              <p className="text-slate-600 text-xs mt-0.5">Ensure all slicers are cleared (showing full totals) or set to your target presentation state. Ensure no visual is actively selected so selection borders do not appear in the PDF.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</span>
            <div>
              <p className="font-bold text-slate-900">Execute Export Command</p>
              <p className="text-slate-600 text-xs mt-0.5">Go to <code className="bg-slate-100 px-2 py-0.5 rounded font-bold text-[#1F4E79]">File → Export → Export to PDF</code> in Power BI Desktop.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</span>
            <div>
              <p className="font-bold text-slate-900">Wait for Generation</p>
              <p className="text-slate-600 text-xs mt-0.5">Power BI will export all visible report pages (Sales Overview, Interactive Insights, and Executive Dashboard) into a single, professional PDF document.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-sm">4</span>
            <div>
              <p className="font-bold text-slate-900">Save to Documentation Folder</p>
              <p className="text-slate-600 text-xs mt-0.5">Save the resulting file as <code className="bg-amber-100 px-2 py-0.5 rounded font-bold text-amber-800">Retail_Sales_Executive_Report.pdf</code> directly inside your <code className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-bold">Documentation/</code> folder.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Save Final PBIX */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Save className="h-5 w-5 mr-2 text-[#1F4E79]" />
          Save Final Power BI Project File
        </h3>
        <p className="text-sm text-gray-600 mb-2">
          Press <kbd className="bg-slate-100 px-2 py-1 rounded border font-mono font-bold text-slate-800">Ctrl + S</kbd> to save all your work to the master project file:
        </p>
        <code className="bg-slate-900 text-sky-400 p-3 rounded-xl block font-mono text-sm shadow">
          Retail_Sales_Dashboard.pbix
        </code>
      </div>

      {/* Complete Project Structure Check */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white font-mono text-sm shadow-xl">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center font-sans">
          <FolderTree className="h-5 w-5 mr-2 text-sky-400" />
          Master Project Directory Audit
        </h3>
        
        <p className="text-slate-400 mb-4 font-sans text-xs">Verify your root project folder is organized exactly as shown below before stakeholder submission:</p>

        <div className="text-amber-400 font-bold">📁 Retail_Sales_Dashboard/</div>
        <div className="ml-4 space-y-3 mt-2">
          
          {/* Dataset Folder */}
          <div>
            <div className="text-sky-400">├── 📁 Dataset/</div>
            <div className="ml-8 text-slate-300 space-y-1">
              <div>├── 📊 Retail_Sales_Data.csv <span className="text-slate-500">(Original dataset)</span></div>
              <div>└── 📄 Data_Dictionary.txt</div>
            </div>
          </div>

          {/* Screenshots Folder */}
          <div>
            <div className="text-emerald-400">├── 📁 Screenshots/</div>
            <div className="ml-8 text-slate-300 space-y-1 text-xs">
              <div className="text-slate-500">// Level 1 Screenshots...</div>
              <div className="text-slate-500">// Level 2 Screenshots...</div>
              <div className="text-slate-500">// Level 3 Screenshots...</div>
              <div className="text-slate-500">// Level 4 Screenshots...</div>
              <div className="text-sky-300">├── 📷 L5_01_Complete_Executive_Dashboard.png</div>
              <div className="text-sky-300">├── 📷 L5_02_Filtered_Dashboard_Electronics.png</div>
              <div className="text-sky-300">├── 📷 L5_03_KPI_Section_Focus.png</div>
              <div className="text-sky-300">└── 📷 L5_04_Product_Insights_Focus.png</div>
            </div>
          </div>

          {/* Documentation Folder */}
          <div>
            <div className="text-purple-400">├── 📁 Documentation/</div>
            <div className="ml-8 text-slate-300 space-y-1">
              <div>├── 📄 Data_Quality_Notes.txt <span className="text-slate-500">(Level 1)</span></div>
              <div>├── 📄 Level_2_Data_Cleaning_Notes.docx <span className="text-slate-500">(Level 2)</span></div>
              <div>├── 📄 Column_Mapping.txt</div>
              <div className="text-amber-300 font-bold">└── 📄 Retail_Sales_Executive_Report.pdf <span className="text-slate-400">← New PDF Export</span></div>
            </div>
          </div>

          {/* Master PBIX */}
          <div className="text-amber-400 font-bold">
            └── 📄 Retail_Sales_Dashboard.pbix <span className="text-emerald-400 font-normal">← Final Saved Master File</span>
          </div>

        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Export & Organization Verified</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your project files are professionally structured and ready for handover. Let's move to the final step: Level 5 Summary & Presentation Simulator!
        </p>
      </div>
    </div>
  );
};

export default L5Step10ExportAndOrganize;

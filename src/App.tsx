import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DataPreview from './components/DataPreview';

// Level 1 Steps
import Step1ProjectSetup from './components/steps/Step1ProjectSetup';
import Step2ImportDataset from './components/steps/Step2ImportDataset';
import Step3ExploreColumns from './components/steps/Step3ExploreColumns';
import Step4DataQualityCheck from './components/steps/Step4DataQualityCheck';
import Step5RenameColumns from './components/steps/Step5RenameColumns';
import Step6DataTypes from './components/steps/Step6DataTypes';
import Step7QualityNotes from './components/steps/Step7QualityNotes';
import Step8Screenshots from './components/steps/Step8Screenshots';
import Step9ProjectStructure from './components/steps/Step9ProjectStructure';
import Step10Summary from './components/steps/Step10Summary';

// Level 2 Steps
import L2Step1OpenProject from './components/steps/level2/L2Step1OpenProject';
import L2Step2RemoveDuplicates from './components/steps/level2/L2Step2RemoveDuplicates';
import L2Step3HandleMissing from './components/steps/level2/L2Step3HandleMissing';
import L2Step4StandardizeText from './components/steps/level2/L2Step4StandardizeText';
import L2Step5FixDates from './components/steps/level2/L2Step5FixDates';
import L2Step6VerifyDataTypes from './components/steps/level2/L2Step6VerifyDataTypes';
import L2Step7CalculatedColumn from './components/steps/level2/L2Step7CalculatedColumn';
import L2Step8Validation from './components/steps/level2/L2Step8Validation';
import L2Step9Documentation from './components/steps/level2/L2Step9Documentation';
import L2Step10Screenshots from './components/steps/level2/L2Step10Screenshots';
import L2Step11Summary from './components/steps/level2/L2Step11Summary';

// Level 3 Steps
import L3Step1OpenProject from './components/steps/level3/L3Step1OpenProject';
import L3Step2CreatePage from './components/steps/level3/L3Step2CreatePage';
import L3Step3BarChart from './components/steps/level3/L3Step3BarChart';
import L3Step4ColumnChart from './components/steps/level3/L3Step4ColumnChart';
import L3Step5TableVisual from './components/steps/level3/L3Step5TableVisual';
import L3Step6Formatting from './components/steps/level3/L3Step6Formatting';
import L3Step7ColorPalette from './components/steps/level3/L3Step7ColorPalette';
import L3Step8Tooltips from './components/steps/level3/L3Step8Tooltips';
import L3Step9Layout from './components/steps/level3/L3Step9Layout';
import L3Step10Screenshots from './components/steps/level3/L3Step10Screenshots';
import L3Step11Summary from './components/steps/level3/L3Step11Summary';

// Level 4 Steps
import L4Step1OpenProject from './components/steps/level4/L4Step1OpenProject';
import L4Step2CreatePage from './components/steps/level4/L4Step2CreatePage';
import L4Step3Slicers from './components/steps/level4/L4Step3Slicers';
import L4Step4KPICards from './components/steps/level4/L4Step4KPICards';
import L4Step5TopProducts from './components/steps/level4/L4Step5TopProducts';
import L4Step6SalesTrend from './components/steps/level4/L4Step6SalesTrend';
import L4Step7Interactions from './components/steps/level4/L4Step7Interactions';
import L4Step8Tooltips from './components/steps/level4/L4Step8Tooltips';
import L4Step9Formatting from './components/steps/level4/L4Step9Formatting';
import L4Step10Screenshots from './components/steps/level4/L4Step10Screenshots';
import L4Step11Summary from './components/steps/level4/L4Step11Summary';

// Level 5 Steps
import L5Step1CreateExecutiveDashboard from './components/steps/level5/L5Step1CreateExecutiveDashboard';
import L5Step2ColorThemeAndTypography from './components/steps/level5/L5Step2ColorThemeAndTypography';
import L5Step3SlicersAndKPIs from './components/steps/level5/L5Step3SlicersAndKPIs';
import L5Step4SalesAnalysisVisuals from './components/steps/level5/L5Step4SalesAnalysisVisuals';
import L5Step5ProductInsightsVisuals from './components/steps/level5/L5Step5ProductInsightsVisuals';
import L5Step6LayoutAndAlignment from './components/steps/level5/L5Step6LayoutAndAlignment';
import L5Step7VisualInteractions from './components/steps/level5/L5Step7VisualInteractions';
import L5Step8DataAccuracyVerification from './components/steps/level5/L5Step8DataAccuracyVerification';
import L5Step9Screenshots from './components/steps/level5/L5Step9Screenshots';
import L5Step10ExportAndOrganize from './components/steps/level5/L5Step10ExportAndOrganize';
import L5Step11FinalPresentation from './components/steps/level5/L5Step11FinalPresentation';

import { ChevronLeft, ChevronRight, Eye, EyeOff, BarChart3, Layers } from 'lucide-react';

function App() {
  const [activeStep, setActiveStep] = useState(1);
  const [currentLevel, setCurrentLevel] = useState(5); // Start at Level 5 as Levels 1-4 are completed
  const [showPreview, setShowPreview] = useState(false);

  const getMaxSteps = () => {
    switch (currentLevel) {
      case 1: return 10;
      case 2: return 11;
      case 3: return 11;
      case 4: return 11;
      case 5: return 11;
      default: return 10;
    }
  };

  const maxSteps = getMaxSteps();

  const renderLevel1Step = () => {
    switch (activeStep) {
      case 1: return <Step1ProjectSetup />;
      case 2: return <Step2ImportDataset />;
      case 3: return <Step3ExploreColumns />;
      case 4: return <Step4DataQualityCheck />;
      case 5: return <Step5RenameColumns />;
      case 6: return <Step6DataTypes />;
      case 7: return <Step7QualityNotes />;
      case 8: return <Step8Screenshots />;
      case 9: return <Step9ProjectStructure />;
      case 10: return <Step10Summary />;
      default: return <Step1ProjectSetup />;
    }
  };

  const renderLevel2Step = () => {
    switch (activeStep) {
      case 1: return <L2Step1OpenProject />;
      case 2: return <L2Step2RemoveDuplicates />;
      case 3: return <L2Step3HandleMissing />;
      case 4: return <L2Step4StandardizeText />;
      case 5: return <L2Step5FixDates />;
      case 6: return <L2Step6VerifyDataTypes />;
      case 7: return <L2Step7CalculatedColumn />;
      case 8: return <L2Step8Validation />;
      case 9: return <L2Step9Documentation />;
      case 10: return <L2Step10Screenshots />;
      case 11: return <L2Step11Summary />;
      default: return <L2Step1OpenProject />;
    }
  };

  const renderLevel3Step = () => {
    switch (activeStep) {
      case 1: return <L3Step1OpenProject />;
      case 2: return <L3Step2CreatePage />;
      case 3: return <L3Step3BarChart />;
      case 4: return <L3Step4ColumnChart />;
      case 5: return <L3Step5TableVisual />;
      case 6: return <L3Step6Formatting />;
      case 7: return <L3Step7ColorPalette />;
      case 8: return <L3Step8Tooltips />;
      case 9: return <L3Step9Layout />;
      case 10: return <L3Step10Screenshots />;
      case 11: return <L3Step11Summary />;
      default: return <L3Step1OpenProject />;
    }
  };

  const renderLevel4Step = () => {
    switch (activeStep) {
      case 1: return <L4Step1OpenProject />;
      case 2: return <L4Step2CreatePage />;
      case 3: return <L4Step3Slicers />;
      case 4: return <L4Step4KPICards />;
      case 5: return <L4Step5TopProducts />;
      case 6: return <L4Step6SalesTrend />;
      case 7: return <L4Step7Interactions />;
      case 8: return <L4Step8Tooltips />;
      case 9: return <L4Step9Formatting />;
      case 10: return <L4Step10Screenshots />;
      case 11: return <L4Step11Summary />;
      default: return <L4Step1OpenProject />;
    }
  };

  const renderLevel5Step = () => {
    switch (activeStep) {
      case 1: return <L5Step1CreateExecutiveDashboard />;
      case 2: return <L5Step2ColorThemeAndTypography />;
      case 3: return <L5Step3SlicersAndKPIs />;
      case 4: return <L5Step4SalesAnalysisVisuals />;
      case 5: return <L5Step5ProductInsightsVisuals />;
      case 6: return <L5Step6LayoutAndAlignment />;
      case 7: return <L5Step7VisualInteractions />;
      case 8: return <L5Step8DataAccuracyVerification />;
      case 9: return <L5Step9Screenshots />;
      case 10: return <L5Step10ExportAndOrganize />;
      case 11: return <L5Step11FinalPresentation />;
      default: return <L5Step1CreateExecutiveDashboard />;
    }
  };

  const renderStep = () => {
    switch (currentLevel) {
      case 1: return renderLevel1Step();
      case 2: return renderLevel2Step();
      case 3: return renderLevel3Step();
      case 4: return renderLevel4Step();
      case 5: return renderLevel5Step();
      default: return renderLevel1Step();
    }
  };

  const getLevelInfo = () => {
    switch (currentLevel) {
      case 1:
        return {
          title: "Level 1 – Data Understanding & Import",
          description: "Import and explore a retail sales dataset to understand its structure, identify data quality issues, and prepare it for analysis.",
          color: "blue",
          gradient: "from-blue-800 to-indigo-900"
        };
      case 2:
        return {
          title: "Level 2 – Data Cleaning & Preparation",
          description: "Clean, transform, and prepare the retail sales dataset to ensure accuracy, consistency, and usability for further analysis.",
          color: "emerald",
          gradient: "from-emerald-700 to-teal-800"
        };
      case 3:
        return {
          title: "Level 3 – Basic Visualizations",
          description: "Create foundational visualizations to analyze retail sales data and identify key business patterns.",
          color: "violet",
          gradient: "from-violet-700 to-purple-900"
        };
      case 4:
        return {
          title: "Level 4 – Interactivity & Insights",
          description: "Enhance the dashboard with interactive filters, KPI cards, and advanced insights for dynamic data analysis.",
          color: "rose",
          gradient: "from-rose-700 to-pink-900"
        };
      case 5:
        return {
          title: "Level 5 – Final Dashboard & Presentation",
          description: "Create a polished, professional, and presentation-ready Power BI dashboard that effectively communicates retail sales performance and business insights.",
          color: "sky",
          gradient: "from-sky-700 via-blue-800 to-slate-900"
        };
      default:
        return {
          title: "Level 1 – Data Understanding & Import",
          description: "Import and explore a retail sales dataset.",
          color: "blue",
          gradient: "from-blue-800 to-indigo-900"
        };
    }
  };

  const levelInfo = getLevelInfo();

  const getLevelButtonColor = () => {
    switch (currentLevel) {
      case 1: return 'bg-blue-600 hover:bg-blue-700 shadow-blue-200';
      case 2: return 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200';
      case 3: return 'bg-violet-600 hover:bg-violet-700 shadow-violet-200';
      case 4: return 'bg-rose-600 hover:bg-rose-700 shadow-rose-200';
      case 5: return 'bg-sky-600 hover:bg-sky-700 shadow-sky-200';
      default: return 'bg-blue-600 hover:bg-blue-700 shadow-blue-200';
    }
  };

  const getLevelDotColor = () => {
    switch (currentLevel) {
      case 1: return 'bg-blue-600';
      case 2: return 'bg-emerald-600';
      case 3: return 'bg-violet-600';
      case 4: return 'bg-rose-600';
      case 5: return 'bg-sky-600';
      default: return 'bg-blue-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header />
      
      {/* Hero Banner */}
      <div className={`bg-gradient-to-r ${levelInfo.gradient} text-white py-8 shadow-md`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <BarChart3 className="h-8 w-8 text-amber-400" />
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Retail Sales Performance Dashboard</h1>
              </div>
              <p className="text-white/90 text-sm md:text-base max-w-2xl font-medium">
                {levelInfo.description}
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center border border-white/10 shadow-sm">
                <div className="flex items-center space-x-2 mb-1">
                  <Layers className="h-4 w-4 text-amber-400" />
                  <span className="text-xs text-white/80 font-bold uppercase tracking-wider">Level</span>
                </div>
                <p className="text-3xl font-extrabold text-amber-400">{currentLevel}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center border border-white/10 shadow-sm">
                <p className="text-xs text-white/80 font-bold uppercase tracking-wider mb-1">Progress</p>
                <p className="text-3xl font-extrabold text-amber-400">{activeStep}/{maxSteps}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          activeStep={activeStep} 
          setActiveStep={setActiveStep}
          currentLevel={currentLevel}
          setCurrentLevel={setCurrentLevel}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            {/* Toggle Data Preview Button */}
            <div className="mb-6 flex justify-between items-center">
              <div className={`px-4 py-2 rounded-xl font-bold shadow-sm ${
                currentLevel === 1 ? 'bg-blue-100 text-blue-800' :
                currentLevel === 2 ? 'bg-emerald-100 text-emerald-800' :
                currentLevel === 3 ? 'bg-violet-100 text-violet-800' :
                currentLevel === 4 ? 'bg-rose-100 text-rose-800' :
                'bg-sky-100 text-sky-800'
              }`}>
                <span className="text-sm font-bold">{levelInfo.title}</span>
              </div>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-bold transition-all shadow-sm ${
                  showPreview
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{showPreview ? 'Hide Dataset Preview' : 'Show Dataset Preview'}</span>
              </button>
            </div>

            {/* Data Preview Panel */}
            {showPreview && (
              <div className="mb-8">
                <DataPreview />
              </div>
            )}

            {/* Step Content */}
            <div className="bg-white rounded-3xl shadow-md border border-gray-200 p-6 lg:p-8">
              {renderStep()}
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setActiveStep(s => Math.max(1, s - 1))}
                disabled={activeStep === 1}
                className="flex items-center space-x-2 px-6 py-3.5 rounded-2xl font-bold bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <ChevronLeft className="h-5 w-5" />
                <span>Previous Step</span>
              </button>

              <div className="flex items-center space-x-1.5">
                {Array.from({ length: maxSteps }, (_, i) => i + 1).map(step => (
                  <button
                    key={step}
                    onClick={() => setActiveStep(step)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      step === activeStep
                        ? `${getLevelDotColor()} w-8`
                        : step < activeStep
                        ? 'bg-green-500'
                        : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveStep(s => Math.min(maxSteps, s + 1))}
                disabled={activeStep === maxSteps}
                className={`flex items-center space-x-2 px-6 py-3.5 rounded-2xl font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md ${getLevelButtonColor()}`}
              >
                <span>Next Step</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Footer */}
            <footer className="mt-12 pt-6 border-t border-gray-200 text-center">
              <p className="text-gray-500 text-sm font-medium">
                © 2024 Sysslan IT Solutions • Power BI Internship Program • {levelInfo.title}
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

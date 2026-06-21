import { BarChart3, Building2, BookOpen, GraduationCap } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-950 text-white shadow-xl relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/20 shadow-sm">
              <Building2 className="h-8 w-8 text-amber-400" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">Sysslan IT Solutions</h1>
              <p className="text-sky-200 text-xs font-semibold flex items-center mt-0.5">
                <GraduationCap className="h-3.5 w-3.5 mr-1 text-amber-400" />
                Power BI Internship Program
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center space-x-6">
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10 shadow-sm">
              <BookOpen className="h-4 w-4 text-amber-400" />
              <span className="text-sm font-bold">Interactive Masterclass</span>
            </div>
            <div className="flex items-center space-x-3">
              <BarChart3 className="h-6 w-6 text-amber-400" />
              <div className="text-right">
                <span className="font-extrabold text-lg block leading-tight">Power BI Training</span>
                <span className="text-xs text-emerald-400 font-bold">Levels 1 to 5 Completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

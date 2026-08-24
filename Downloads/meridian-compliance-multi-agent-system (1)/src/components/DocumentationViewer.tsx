import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Copy, 
  Check, 
  BookOpen, 
  ShieldAlert, 
  FolderTree, 
  Download 
} from 'lucide-react';
import { PROJECT_ARCHIVE_FILES } from '../data/projectArchive';

export const DocumentationViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState(PROJECT_ARCHIVE_FILES[0]);
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFiles = PROJECT_ARCHIVE_FILES.filter(f => 
    f.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopyContent = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <FileText className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-100">Project Specification & Deliverables Archive (D1–D7)</h2>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Complete markdown specifications, C4 architecture diagrams, message schemas, and the 5 deliberate specification error corrections.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>{PROJECT_ARCHIVE_FILES.length} Deliverable Documents</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 4 Columns: File Tree */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search documents (e.g. D1, C4, errors)..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5 max-h-[550px] overflow-y-auto no-scrollbar pr-1">
              {filteredFiles.map((file) => {
                const isSelected = selectedFile.path === file.path;
                const isErrorDoc = file.path.includes('error') || file.path.includes('ERRORS');
                const isReadme = file.path.includes('README') || file.path.includes('SELF-ASSESSMENT');

                return (
                  <div
                    key={file.path}
                    onClick={() => setSelectedFile(file)}
                    className={`p-2.5 rounded-lg border transition-all cursor-pointer text-xs ${
                      isSelected
                        ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/40 text-blue-300 font-semibold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <FileText className={`w-3.5 h-3.5 shrink-0 ${isErrorDoc ? 'text-rose-400' : isReadme ? 'text-amber-400' : 'text-blue-400'}`} />
                      <span className="font-mono truncate">{file.path}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 8 Columns: Document Viewer */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-200">{selectedFile.path}</span>
              </div>

              <button
                id="copy-doc-content-btn"
                onClick={handleCopyContent}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Markdown' : 'Copy Content'}</span>
              </button>
            </div>

            <pre className="p-4 rounded-lg bg-slate-950 text-slate-300 text-xs font-mono whitespace-pre-wrap leading-relaxed border border-slate-800 max-h-[600px] overflow-y-auto">
              {selectedFile.content}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

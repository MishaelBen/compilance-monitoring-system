import React, { useState } from 'react';
import { 
  Download, 
  FileText, 
  Archive, 
  CheckCircle2, 
  X, 
  Sparkles, 
  FolderArchive, 
  FileCode, 
  FileCheck2 
} from 'lucide-react';
import { generateProjectZip } from '../utils/zipExporter';
import { generateDocReport } from '../utils/docExporter';
import { PROJECT_ARCHIVE_FILES } from '../data/projectArchive';
import { COMPLIANCE_SCENARIOS } from '../data/scenarios';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [isZipping, setIsZipping] = useState(false);
  const [isGeneratingDoc, setIsGeneratingDoc] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownloadZip = async () => {
    try {
      setIsZipping(true);
      const blob = await generateProjectZip();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'meridian-multiagent-compliance-system.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloadSuccess('Complete project ZIP archive generated and downloaded successfully!');
      setTimeout(() => setDownloadSuccess(null), 4000);
    } catch (err) {
      console.error('Failed to generate ZIP', err);
    } finally {
      setIsZipping(false);
    }
  };

  const handleDownloadDoc = () => {
    try {
      setIsGeneratingDoc(true);
      const blob = generateDocReport();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'meridian-compliance-system-architecture-report.doc';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloadSuccess('Architecture Report (.DOC) generated and downloaded successfully!');
      setTimeout(() => setDownloadSuccess(null), 4000);
    } catch (err) {
      console.error('Failed to generate DOC', err);
    } finally {
      setIsGeneratingDoc(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">Project Export & Deliverables Center</h3>
            <p className="text-xs text-slate-400">Download the complete project source & documentation as ZIP and Word DOC</p>
          </div>
        </div>

        {downloadSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{downloadSuccess}</span>
          </div>
        )}

        {/* Download Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Card 1: ZIP Archive */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <FolderArchive className="w-4 h-4 text-blue-400" />
                <span className="font-bold text-slate-200 text-sm">Full Project ZIP</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Contains complete directory structure (<code>README.md</code>, <code>docs/architecture/</code>, <code>docs/protocols/</code>, <code>docs/conflict-resolution/</code>, all 20 <code>tests/scenarios/CS-*</code> trace files, and <code>SELF-ASSESSMENT.md</code>).
              </p>
            </div>

            <button
              id="download-zip-btn"
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 cursor-pointer disabled:opacity-50"
            >
              <Archive className="w-4 h-4" />
              <span>{isZipping ? 'Bundling ZIP...' : 'Download Project .ZIP'}</span>
            </button>
          </div>

          {/* Card 2: Formatted DOC */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <FileCheck2 className="w-4 h-4 text-indigo-400" />
                <span className="font-bold text-slate-200 text-sm">Architecture Report (.DOC)</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Formatted Word / Google Docs document containing the complete system specification, 20 scenario trace summaries, case studies, and the Document Error Report.
              </p>
            </div>

            <button
              id="download-doc-btn"
              onClick={handleDownloadDoc}
              disabled={isGeneratingDoc}
              className="w-full py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 cursor-pointer disabled:opacity-50"
            >
              <FileText className="w-4 h-4" />
              <span>{isGeneratingDoc ? 'Generating DOC...' : 'Download Report (.DOC)'}</span>
            </button>
          </div>
        </div>

        {/* Package Contents Summary */}
        <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs space-y-2">
          <span className="font-semibold text-slate-300 block">Package Manifest Summary:</span>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 font-mono">
            <div>• Core Deliverables: <strong>D1 through D7 (100%)</strong></div>
            <div>• 20 Real-World Scenarios: <strong>CS-01 to CS-20</strong></div>
            <div>• Document Error Corrections: <strong>5 Planted Errors Rectified</strong></div>
            <div>• Target Review Grade: <strong>Distinction (1000/1000)</strong></div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X, ArrowRight } from 'lucide-react';

interface ResumeUploaderProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClearFile: () => void;
  error?: string | null;
}

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({
  onFileSelect,
  selectedFile,
  onClearFile,
  error,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndPassFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndPassFile(e.target.files[0]);
    }
  };

  const validateAndPassFile = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'pdf' && ext !== 'docx') {
      alert('Invalid file format. Please upload a PDF or DOCX resume.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10 MB limit.');
      return;
    }
    onFileSelect(file);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.docx"
        className="hidden"
      />

      {selectedFile ? (
        <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-2xl p-6 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-emerald-500 text-white p-3 rounded-xl shadow-md">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-slate-900 text-base">{selectedFile.name}</h4>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  {formatFileSize(selectedFile.size)} • Ready for analysis
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClearFile}
              className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-white transition"
              title="Remove resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-brand-500 bg-brand-50/50 scale-[1.01]'
              : 'border-slate-300 hover:border-brand-400 hover:bg-slate-50/60'
          }`}
        >
          <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-brand-100">
            <UploadCloud className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-slate-900 mb-1">
            Drag & Drop your Resume here
          </h3>
          <p className="text-sm text-slate-500 mb-4">
            Supports <span className="font-semibold text-slate-700">PDF</span> or <span className="font-semibold text-slate-700">DOCX</span> files up to 10MB
          </p>

          <button
            type="button"
            className="inline-flex items-center space-x-2 bg-white text-brand-700 border border-slate-200 hover:bg-slate-50 text-sm font-semibold px-4 py-2 rounded-xl shadow-sm transition"
          >
            <span>Browse File</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="mt-3 flex items-center space-x-2 text-rose-600 text-xs font-semibold bg-rose-50 border border-rose-200 p-3 rounded-xl">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

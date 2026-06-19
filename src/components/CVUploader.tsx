import React, { useCallback, useState } from 'react';
import { Upload, FileText, X, CheckCircle, AlertCircle, Loader2, Eye, EyeOff } from 'lucide-react';
import type { CVFile } from '../types';
import { extractFromPDF } from '../lib/extractors/pdfExtractor';
import { extractFromDOCX } from '../lib/extractors/docxExtractor';
import { extractFromTXT } from '../lib/extractors/txtExtractor';

interface CVUploaderProps {
  cvFile: CVFile | null;
  onCVChange: (cvFile: CVFile | null) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}



const ACCEPTED_EXTENSIONS = ['.pdf', '.docx', '.doc', '.txt'];

export default function CVUploader({ cvFile, onCVChange }: CVUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const processFile = useCallback(async (file: File) => {
    const newCVFile: CVFile = {
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      extractedText: '',
      status: 'extracting',
    };
    onCVChange(newCVFile);

    try {
      let text = '';
      const ext = file.name.split('.').pop()?.toLowerCase();

      if (file.type === 'application/pdf' || ext === 'pdf') {
        text = await extractFromPDF(file);
      } else if (
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
        ext === 'docx' || ext === 'doc'
      ) {
        text = await extractFromDOCX(file);
      } else {
        text = await extractFromTXT(file);
      }

      onCVChange({ ...newCVFile, extractedText: text, status: 'done' });
    } catch (err: any) {
      onCVChange({ ...newCVFile, status: 'error', error: err.message || 'Failed to extract text' });
    }
  }, [onCVChange]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  }, [processFile]);

  const getFileIcon = () => {
    if (!cvFile) return null;
    const ext = cvFile.name.split('.').pop()?.toLowerCase();
    return (
      <div className={`file-type-badge ${ext}`}>{ext?.toUpperCase()}</div>
    );
  };

  return (
    <div className="uploader-container">
      <div className="section-header">
        <div className="section-icon">
          <FileText size={20} />
        </div>
        <div>
          <h2 className="section-title">Upload Your CV</h2>
          <p className="section-subtitle">Supports PDF, Word (.docx), and TXT files</p>
        </div>
      </div>

      {!cvFile ? (
        <div
          className={`drop-zone ${isDragging ? 'dragging' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('cv-file-input')?.click()}
        >
          <input
            id="cv-file-input"
            type="file"
            accept=".pdf,.docx,.doc,.txt"
            onChange={handleFileInput}
            style={{ display: 'none' }}
          />
          <div className="drop-zone-content">
            <div className="upload-icon-wrapper">
              <Upload size={32} className="upload-icon" />
            </div>
            <p className="drop-zone-title">
              {isDragging ? 'Drop your CV here!' : 'Drag & drop your CV here'}
            </p>
            <p className="drop-zone-subtitle">or click to browse files</p>
            <div className="supported-formats">
              {ACCEPTED_EXTENSIONS.map(ext => (
                <span key={ext} className="format-badge">{ext.toUpperCase()}</span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="file-card">
          <div className="file-card-header">
            <div className="file-info">
              {getFileIcon()}
              <div className="file-details">
                <p className="file-name">{cvFile.name}</p>
                <p className="file-size">{formatFileSize(cvFile.size)}</p>
              </div>
            </div>
            <div className="file-actions">
              {cvFile.status === 'done' && (
                <button
                  className="icon-btn preview-btn"
                  onClick={() => setShowPreview(!showPreview)}
                  title={showPreview ? 'Hide preview' : 'Show extracted text'}
                >
                  {showPreview ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              )}
              <button
                className="icon-btn remove-btn"
                onClick={() => { onCVChange(null); setShowPreview(false); }}
                title="Remove file"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="file-status">
            {cvFile.status === 'extracting' && (
              <div className="status-row extracting">
                <Loader2 size={16} className="spin" />
                <span>Extracting text from your CV...</span>
              </div>
            )}
            {cvFile.status === 'done' && (
              <div className="status-row success">
                <CheckCircle size={16} />
                <span>
                  Text extracted successfully — {cvFile.extractedText.split(/\s+/).length} words detected
                </span>
              </div>
            )}
            {cvFile.status === 'error' && (
              <div className="status-row error">
                <AlertCircle size={16} />
                <span>{cvFile.error || 'Extraction failed'}</span>
              </div>
            )}
          </div>

          {showPreview && cvFile.extractedText && (
            <div className="text-preview">
              <div className="preview-header">
                <span>Extracted Text Preview</span>
                <span className="preview-chars">{cvFile.extractedText.length} characters</span>
              </div>
              <div className="preview-content">
                <pre>{cvFile.extractedText.slice(0, 1200)}{cvFile.extractedText.length > 1200 ? '\n\n[... truncated for preview ...]' : ''}</pre>
              </div>
            </div>
          )}

          {cvFile.status === 'done' && (
            <button
              className="replace-btn"
              onClick={() => document.getElementById('cv-file-input')?.click()}
            >
              <input
                id="cv-file-input"
                type="file"
                accept=".pdf,.docx,.doc,.txt"
                onChange={handleFileInput}
                style={{ display: 'none' }}
              />
              <Upload size={14} /> Replace CV
            </button>
          )}
        </div>
      )}
    </div>
  );
}

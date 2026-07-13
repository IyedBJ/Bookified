'use client';

import React from 'react';
import { Cloud } from 'lucide-react';

interface PdfUploadProps {
  file: File | null;
  onChange: (file: File | null) => void;
}

const PdfUpload: React.FC<PdfUploadProps> = ({ file, onChange }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      onChange(selectedFile);
    }
  };

  return (
    <div className="mb-8">
      <label className="block text-sm font-semibold text-gray-800 mb-3">
        Book PDF File
      </label>
      <label
        htmlFor="pdf-upload"
        className="flex flex-col items-center justify-center w-full h-48 bg-white border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <Cloud className="w-12 h-12 text-gray-400 mb-2" />
          <p className="text-sm font-medium text-gray-500">Click to upload PDF</p>
          <p className="text-xs text-gray-400">PDF file (max 50MB)</p>
        </div>
        <input
          id="pdf-upload"
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>
      {file && (
        <p className="mt-2 text-sm text-green-600 font-medium">{file.name}</p>
      )}
    </div>
  );
};

export default PdfUpload;

'use client';

import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  file: File | null;
  onChange: (file: File | null) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ file, onChange }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      onChange(selectedFile);
    }
  };

  return (
    <div className="mb-8">
      <label className="block text-sm font-semibold text-gray-800 mb-3">
        Cover Image (Optional)
      </label>
      <label
        htmlFor="image-upload"
        className="flex flex-col items-center justify-center w-full h-48 bg-white border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <ImageIcon className="w-12 h-12 text-gray-400 mb-2" />
          <p className="text-sm font-medium text-gray-500">Click to upload cover image</p>
          <p className="text-xs text-gray-400">Leave empty to auto-generate from PDF</p>
        </div>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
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

export default ImageUpload;

'use client';

import React from 'react';

interface BookInfoProps {
  title: string;
  author: string;
  onTitleChange: (title: string) => void;
  onAuthorChange: (author: string) => void;
}

const BookInfo: React.FC<BookInfoProps> = ({
  title,
  author,
  onTitleChange,
  onAuthorChange,
}) => {
  return (
    <>
      {/* Title Field */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="ex: Rich Dad Poor Dad"
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
        />
      </div>

      {/* Author Field */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          Author Name
        </label>
        <input
          type="text"
          value={author}
          onChange={(e) => onAuthorChange(e.target.value)}
          placeholder="ex: Robert Kiyosaki"
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
        />
      </div>
    </>
  );
};

export default BookInfo;

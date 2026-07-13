'use client';

import React, { useState } from 'react';
import UsageBadge from './ui/UsageBadge';
import PdfUpload from './ui/PdfUpload';
import ImageUpload from './ui/ImageUpload';
import BookInfo from './ui/BookInfo';
import VoiceSelector from './ui/VoiceSelector';
import SubmitButton from './ui/SubmitButton';

type VoiceType = 'dave' | 'daniel' | 'chris' | 'rachel' | 'sarah' | null;

const UploadForm: React.FC = () => {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<VoiceType>('rachel');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfFile || !title || !author || !selectedVoice) {
      alert('Veuillez remplir tous les champs requis');
      return;
    }

    setIsLoading(true);
    // TODO: Ajouter la logique d'upload ici
    console.log({
      pdfFile,
      coverImage,
      title,
      author,
      voice: selectedVoice,
    });
    setIsLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto rounded-lg p-8"
      style={{ backgroundColor: '#F5EFE7' }}
    >
      <UsageBadge used={5} total={10} />

      <PdfUpload file={pdfFile} onChange={setPdfFile} />

      <ImageUpload file={coverImage} onChange={setCoverImage} />

      <BookInfo
        title={title}
        author={author}
        onTitleChange={setTitle}
        onAuthorChange={setAuthor}
      />

      <VoiceSelector selectedVoice={selectedVoice} onChange={setSelectedVoice} />

      <SubmitButton isLoading={isLoading} />
    </form>
  );
};

export default UploadForm;

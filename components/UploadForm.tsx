'use client';

import React, { useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import { upload } from '@vercel/blob/client';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { createBook } from '@/lib/actions/book.actions';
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
  const { userId } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfFile || !title || !author || !selectedVoice) {
      toast.error('Veuillez remplir tous les champs requis');
      return;
    }

    if (!userId) {
      toast.error('Vous devez être connecté');
      return;
    }

    try {
      setIsLoading(true);

      const pdfBlob = await upload(pdfFile.name, pdfFile, {
        access: 'public',
        handleUploadUrl: '/api/upload',
      });

      let coverUrl = '';
      let coverBlobKey = '';
      if (coverImage) {
        const coverBlob = await upload(coverImage.name, coverImage, {
          access: 'public',
          handleUploadUrl: '/api/upload',
        });
        coverUrl = coverBlob.url;
        coverBlobKey = coverBlob.url;
      }

      const bookData = {
        clerkId: userId,
        title,
        author,
        persona: selectedVoice,
        fileURL: pdfBlob.url,
        fileBlobKey: pdfBlob.url,
        coverURL: coverUrl ? coverUrl : undefined,
        coverBlobKey: coverBlobKey ? coverBlobKey : undefined,
        fileSize: pdfFile.size,
      };

      const result = await createBook(bookData);

      if (result.success) {
        toast.success('Livre ajouté avec succès!');
        router.push('/');
      } else {
        toast.error((result.error as string) || 'Erreur lors de la création du livre');
      }
    } catch (error) {
      console.error(error);
      toast.error('Une erreur est survenue lors du téléchargement');
    } finally {
      setIsLoading(false);
    }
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

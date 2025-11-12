'use client';
import { Label, Text } from '@fluentui/react';
import React, { useState } from 'react';

export default function FileUpload() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <>
      <Label>Upload Document (PDF or Word)</Label>
      <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
      {file && <Text>Selected File: {file.name}</Text>}
    </>
  );
}

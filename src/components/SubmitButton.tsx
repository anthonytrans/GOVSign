'use client';
import { PrimaryButton } from '@fluentui/react';

export default function SubmitButton() {
  const handleSubmit = () => {
    alert('Document submitted for signing!');
  };

  return <PrimaryButton text="Send for Signature" onClick={handleSubmit} />;
}

'use client';
import { Dropdown, IDropdownOption, Label } from '@fluentui/react';
import React, { useState } from 'react';

const mockUsers: IDropdownOption[] = [
  { key: 'user1', text: 'Alice Johnson' },
  { key: 'user2', text: 'Bob Smith' },
  { key: 'user3', text: 'Charlie Lee' },
];

export default function SignerDropdown() {
  const [signers, setSigners] = useState<string[]>([]);

  const handleChange = (
    event: React.FormEvent<HTMLDivElement>,
    option?: IDropdownOption
  ) => {
    if (!option) return;
    const updated = option.selected
      ? [...signers, option.key as string]
      : signers.filter((key) => key !== option.key);
    setSigners(updated);
  };

  return (
    <>
      <Label>Select Signers</Label>
      <Dropdown
        placeholder="Select signers"
        multiSelect
        options={mockUsers}
        selectedKeys={signers}
        onChange={handleChange}
      />
    </>
  );
}

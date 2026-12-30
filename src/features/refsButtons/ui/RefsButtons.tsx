import { ClickTimer } from 'entities/clickTimer';
import { FocusTracker } from 'entities/focusTracker';
import { PreviousInput } from 'entities/previousInput';
import React from 'react';

export const RefsButtons: React.FC = () => {
  return (
    <div>
      Refs Buttons
      <ClickTimer />
      <PreviousInput />
      <FocusTracker />
    </div>
  );
};

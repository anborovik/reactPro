import React from 'react';

export interface IFilterBtnProps {
  name: string;
  disabled?: boolean;
  selected: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

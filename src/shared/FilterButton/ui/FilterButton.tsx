import React from 'react';
import type { IFilterBtnProps } from '../model/types';
import cls from './FilterButton.module.css';
import cx from 'classnames';

export const FilterButton: React.FC<IFilterBtnProps> = ({
  name,
  disabled = false,
  selected,
  onClick,
}) => {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={cx(cls['filter-btn'], { [cls.selected]: selected })}
    >
      {name}
    </button>
  );
};

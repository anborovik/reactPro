import React, { useCallback, memo } from 'react';
import type { IFilterBtnProps } from '../model/types';
import cls from './FilterButton.module.css';
import cx from 'classnames';

export const FilterButton: React.FC<IFilterBtnProps> = memo(
  ({ filter, disabled = false, selected, setFilter }: IFilterBtnProps) => {
    const onClick = useCallback(() => setFilter(filter), [filter, setFilter]);

    return (
      <button
        disabled={disabled}
        onClick={onClick}
        className={cx(cls['filter-btn'], { [cls.selected]: selected })}
      >
        {filter}
      </button>
    );
  },
);

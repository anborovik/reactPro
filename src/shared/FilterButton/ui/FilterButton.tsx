import React, { useCallback, memo } from 'react';
import type { IFilterBtnProps } from '../model/types';
import cls from './FilterButton.module.css';
import cx from 'classnames';

export const FilterButton: React.FC<IFilterBtnProps> = memo(({
  name,
  disabled = false,
  selected,
  setFilter
}: IFilterBtnProps) => {
  const onClick = useCallback(
    (_: React.MouseEvent<HTMLButtonElement, MouseEvent>) => setFilter(name),
    [name, setFilter]
  )

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={cx(cls['filter-btn'], { [cls.selected]: selected })}
    >
      {name}
    </button>
  );
});

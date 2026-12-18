import React, { memo } from 'react';
import type { Task } from '../model/types';
import cls from './TaskCard.module.css';
import cx from 'classnames';

export const TaskCard: React.FC<Task> = memo(({ title, completed }: Task) => {
  return <div className={cx(cls.task, { [cls.completed]: completed })}>{title}</div>;
});

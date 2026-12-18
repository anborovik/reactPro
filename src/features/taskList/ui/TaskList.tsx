import React from 'react';
import { TASKS_LIST, FILTERS } from '../model/data';
import cls from './TaskList.module.css';
import { useTasks } from '../model/useTasks';
import { TaskCard } from 'entities/task';
import { FilterButton } from 'shared/FilterButton';
import { RemoveButton } from 'shared/RemoveButton';

export const TaskList: React.FC = () => {
  const { tasks, filter, removeTask, setFilter } = useTasks(TASKS_LIST);

  return (
    <div className={cls['task-list']}>
      <div className={cls.filter}>
        {FILTERS.map((f) => (
          <FilterButton
            key={f}
            filter={f}
            selected={f === filter}
            setFilter={setFilter as (filter: string) => void}
          />
        ))}
      </div>
      <div className={cls.tasks}>
        {tasks.map((task) => (
          <div key={task.id} className={cls['task-card']}>
            <TaskCard id={task.id} title={task.title} completed={task.completed} />
            <RemoveButton id={task.id} handleRemove={removeTask} />
          </div>
        ))}
      </div>
    </div>
  );
};

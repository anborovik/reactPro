import type { Task } from 'entities/task';
import { useCallback, useState, useMemo } from 'react';

export type Filter = 'all' | 'completed' | 'incompleted';

interface IUseTasks {
  setFilter: (filter: Filter) => void;
  removeTask: (id: string) => void;
  tasks: Task[];
  filter: Filter;
}

export const useTasks = (initial: Task[]): IUseTasks => {
  const [filter, setFilter] = useState('all' as Filter);
  const [tasksData, setTasksData] = useState(initial);

  const filteredTasks = useMemo(
    () =>
      tasksData.filter((task) => {
        if (filter === 'completed') return task.completed;
        else if (filter === 'incompleted') return !task.completed;
        else return true;
      }),
    [tasksData.length, filter],
  );

  const removeTask = useCallback(
    (id: string): void => {
      setTasksData(tasksData.filter((task) => id !== task.id));
    },
    [tasksData.length],
  );

  return {
    tasks: filteredTasks,
    filter,
    removeTask,
    setFilter,
  };
};

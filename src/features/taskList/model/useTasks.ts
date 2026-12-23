import type { Task } from 'entities/task';
import { useGetTasksQuery } from 'entities/task/api/tasksApi';
import { useCallback, useState, useMemo, useEffect } from 'react';

export type Filter = 'all' | 'completed' | 'incompleted';

interface IUseTasks {
  setFilter: (filter: Filter) => void;
  removeTask: (id: string) => void;
  tasks: Task[];
  filter: Filter;
}

export const useTasks = (): IUseTasks => {
  const { data, isSuccess } = useGetTasksQuery();
  const [filter, setFilter] = useState('all' as Filter);
  const [tasksData, setTasksData] = useState(data as Task[]);

  useEffect(() => {
    if (isSuccess && tasksData === undefined) setTasksData(data);
  }, [isSuccess, data, tasksData]);

  const filteredTasks = useMemo(
    () =>
      (tasksData ?? []).filter((task) => {
        if (filter === 'completed') return task.completed;
        else if (filter === 'incompleted') return !task.completed;
        else return true;
      }),
    [tasksData, filter],
  );

  const removeTask = useCallback(
    (id: string): void => {
      setTasksData((tasksData ?? []).filter((task) => id !== task.id));
    },
    [tasksData, setTasksData],
  );

  return {
    tasks: filteredTasks,
    filter,
    removeTask,
    setFilter,
  };
};

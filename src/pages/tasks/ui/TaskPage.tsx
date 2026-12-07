import React from 'react';
import { TaskWidget } from 'widgets/tasks';

export const TaskPage: React.FC = () => {
  return (
    <div>
      <h1>My Tasks</h1>
      <TaskWidget />
    </div>
  );
};

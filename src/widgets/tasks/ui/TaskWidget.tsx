import { TaskList } from 'features/taskList';
import React from 'react';

export const TaskWidget: React.FC = () => {
  return (
    <div>
      Task Widget
      <TaskList />
    </div>
  );
};

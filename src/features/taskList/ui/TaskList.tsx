import React, { useCallback, useEffect, useState } from "react";
import { TASKS_LIST, FILTERS } from "../model/data";
import cls from './TaskList.module.css'
import { useTasks, type Filter } from "../model/useTasks";
import { TaskCard } from "entities/task";
import { FilterButton } from "shared/FilterButton";

export const TaskList: React.FC = () => {
    const {
        tasks,
        filter,
        removeTask,
        setFilter
    } = useTasks(TASKS_LIST)

    const [filteredTasks, setFilteredTasks] = useState(tasks)

    useEffect(
        () => setFilteredTasks(
            tasks.filter(
                task => {
                    if (filter === 'completed') return task.completed
                    else if (filter === 'incompleted') return !task.completed
                    else return true
                }
            )
        ),
        [tasks.length, filter]
    )

    return <div className={cls['task-list']}>
        <div className={cls.filter}>
            {FILTERS.map(
                f => <FilterButton
                    key={f}
                    name={f}
                    onClick={useCallback((_) => setFilter(f as Filter), [setFilter])}
                />
            )}
        </div>
        <div className={cls.tasks}>
            {filteredTasks.map(task => <div key={task.id} className={cls['task-card']}>
                <TaskCard id={task.id} title={task.title} completed={task.completed}/>
                <button
                    onClick={(_) => removeTask(task.id)}
                >
                    Remove
                </button>
            </div>)}
        </div>
    </div>
}
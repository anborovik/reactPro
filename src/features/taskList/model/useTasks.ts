import type { Task } from 'entities/task'
import { useCallback, useState } from 'react'

export type Filter = 'all' | 'completed' | 'incompleted'

interface IUseTasks {
    setFilter: (f: Filter) => void
    removeTask: (id: string) => void
    tasks: Task[]
    filter: Filter

}

export const useTasks = (initial: Task[]): IUseTasks => {
    const [filter, setFilter] = useState('all' as Filter)
    const [tasks, setTasks] = useState(initial)

    const removeTask = useCallback((id: string): void => {
        setTasks(
            tasks.filter(task => id !== task.id)
        )
    }, [tasks.length])


    return {
        tasks,
        filter,
        removeTask,
        setFilter
    }
}
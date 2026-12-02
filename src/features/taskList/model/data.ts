import type { Task } from 'entities/task'

export const FILTERS = ['all', 'completed', 'incompleted']

export const TASKS_LIST: Task[] = [
    { id: 't-001', title: 'Купить молоко', completed: false },
    { id: 't-002', title: 'Вынести мусор', completed: true },
    { id: 't-003', title: 'Записаться к стоматологу', completed: false },
    { id: 't-010', title: 'Отправить отчёт за квартал', completed: false },
    { id: 't-011', title: 'Согласовать макет с заказчиком', completed: true },
    { id: 't-012', title: 'Обновить зависимости в репозитории', completed: false },
    { id: 't-020', title: 'Прочитать главу 4 по алгоритмам', completed: true },
    { id: 't-021', title: 'Решить задачник №7', completed: false },
    { id: 't-022', title: 'Повторить билеты к экзамену', completed: false },
    { id: 't-030', title: 'Позвонить маме', completed: true },
    { id: 't-031', title: 'Забрать посылку с почты', completed: false },
    { id: 't-032', title: 'Полить цветы на подоконнике', completed: true },
    { id: 't-033', title: 'Написать отзыв о курсе', completed: false },
    { id: 't-034', title: 'Сменить пароль от Wi-Fi', completed: false },
    { id: 't-035', title: 'Проверить срок действия страховки', completed: true }
]
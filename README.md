Анализ производительности через DevTools

Удаление элемента
Лишних рендеров нет - только TaskList и RemoveButton которые зависят от длины массива задач. TaskCard не рендерятся
![alt text](image-2.png)

Переключение фильтра
Рендерятся только FilterButton и TaskList. Остальное мемоизировано
![alt text](image-3.png)

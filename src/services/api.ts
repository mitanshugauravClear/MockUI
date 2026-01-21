import axios from 'axios';
import type { Todo, TodoResponse } from '../types/todo';

const api = axios.create({
    baseURL: 'https://dummyjson.com',
});

export const fetchTodos = async (limit: number, skip: number, search?: string) => {
    if (search) {
        // Client-side search for DummyJSON todos (since server-side search is not supported for todos)
        const allResponse = await api.get<TodoResponse>('/todos?limit=0');
        const allTodos = allResponse.data.todos;
        const filtered = allTodos.filter(t => t.todo.toLowerCase().includes(search.toLowerCase()));

        // Manual pagination on filtered results
        const paginated = filtered.slice(skip, skip + limit);
        return {
            todos: paginated,
            total: filtered.length,
            skip,
            limit
        };
    }

    const url = `/todos`;
    const params: any = { limit, skip };
    const response = await api.get<TodoResponse>(url, { params });
    return response.data;
};

export const fetchTodoById = async (id: number) => {
    const response = await api.get<Todo>(`/todos/${id}`);
    return response.data;
};

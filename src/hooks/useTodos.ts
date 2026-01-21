import { useState, useEffect, useCallback } from 'react';
import type { Todo } from '../types/todo';
import { fetchTodos } from '../services/api';

const LIMIT = 20;

export const useTodos = (searchQuery: string) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState(true);
    const [total, setTotal] = useState(0);

    const [skip, setSkip] = useState(0);

    // Reset when search query changes
    useEffect(() => {
        setTodos([]);
        setSkip(0);
        setHasMore(true);
        setTotal(0);
        loadMore(0, searchQuery, true);
    }, [searchQuery]);

    const loadMore = useCallback(async (currentSkip: number, query: string, isReset: boolean = false) => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchTodos(LIMIT, currentSkip, query);

            setTodos(prev => isReset ? data.todos : [...prev, ...data.todos]);
            setTotal(data.total);

            setHasMore(currentSkip + LIMIT < data.total);

        } catch (err: any) {
            setError(err.message || 'Failed to fetch todos');
        } finally {
            setLoading(false);
        }
    }, []);

    const loadNextPage = useCallback(() => {
        if (!loading && hasMore) {
            const nextSkip = skip + LIMIT;
            setSkip(nextSkip);
            loadMore(nextSkip, searchQuery);
        }
    }, [loading, hasMore, skip, searchQuery, loadMore]);

    return { todos, loading, error, hasMore, total, loadNextPage };
};

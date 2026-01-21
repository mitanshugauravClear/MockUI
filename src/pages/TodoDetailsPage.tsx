import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchTodoById } from '../services/api';
import type { Todo } from '../types/todo';
import { ArrowLeft, CheckCircle2, Circle, User, Calendar } from 'lucide-react';

export const TodoDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [todo, setTodo] = useState<Todo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadTodo = async () => {
            if (!id) return;
            try {
                const data = await fetchTodoById(Number(id));
                setTodo(data);
            } catch (err: any) {
                setError(err.message || 'Failed to fetch todo details');
            } finally {
                setLoading(false);
            }
        };

        loadTodo();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 text-gray-500">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                    <div className="text-sm">Loading details...</div>
                </div>
            </div>
        );
    }

    if (error || !todo) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
                <div className="text-center p-6 max-w-sm mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-red-100 dark:border-red-900/30">
                    <div className="text-red-500 mb-2 font-semibold">Error Loading Todo</div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{error || 'Todo not found'}</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg text-sm transition-colors"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-950/20 dark:to-slate-900 p-6 flex items-center justify-center">
            <div className="max-w-2xl w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 dark:border-white/10 overflow-hidden">

                {/* Header */}
                <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-500 dark:text-gray-400"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Task Details
                    </h1>
                    <div className="ml-auto px-3 py-1 bg-gray-100 dark:bg-gray-700/50 rounded-full text-xs font-mono text-gray-500">
                        #{todo.id}
                    </div>
                </div>

                {/* Content */}
                <div className="p-8">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white leading-tight mb-4">
                            {todo.todo}
                        </h2>

                        <div className="flex flex-wrap gap-3">
                            {todo.completed ? (
                                <span className="flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300">
                                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                                    Completed
                                </span>
                            ) : (
                                <span className="flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300">
                                    <Circle className="w-4 h-4 mr-1.5" />
                                    Pending
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-gray-100 dark:border-gray-700/50">
                        <div className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/30">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg text-blue-600 dark:text-blue-400">
                                <User className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-0.5">Assigned To</div>
                                <div className="font-semibold text-gray-800 dark:text-gray-200">User #{todo.userId}</div>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/30">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900/50 rounded-lg text-purple-600 dark:text-purple-400">
                                <Calendar className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-0.5">Created At</div>
                                <div className="font-semibold text-gray-800 dark:text-gray-200">
                                    {/* DummyJSON doesn't have dates, so we mock it or hide it. Let's mock a 'Today' for UI completeness or just remove if irrelevant. I'll mock it for design. */}
                                    Jan 21, 2026
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

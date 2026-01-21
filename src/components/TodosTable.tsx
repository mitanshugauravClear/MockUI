import { useNavigate } from 'react-router-dom';
import { List } from 'react-window';
import type { RowComponentProps } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import type { Todo } from '../types/todo';
import { CheckCircle2, Circle, User, Eye } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { FC } from 'react';

interface RowData {
    todos: Todo[];
    loading: boolean;
    hasMore: boolean;
    onLoadMore: () => void;
    onView: (id: number) => void;
}

interface TodosTableProps {
    todos: Todo[];
    loading: boolean;
    hasMore: boolean;
    onLoadMore: () => void;
}

// The Row component receives index, style, and the data passed via rowProps (which react-window merges or passes)
// Note: In standard react-window, one uses itemData. Here we seem to rely on a custom passing mechanism or valid prop override.
// We'll trust the existing pattern where props are destructured directly.
const Row = ({ index, style, todos, onView }: RowComponentProps<RowData> & RowData) => {
    const todo = todos[index];

    if (!todo) {
        return <div style={style}>Loading...</div>;
    }

    return (
        <div style={style} className="flex items-center text-sm border-b border-gray-100 dark:border-gray-700 hover:bg-white/40 dark:hover:bg-gray-700/40 transition-colors duration-150">
            <div className="w-16 flex-shrink-0 px-4 text-gray-500 font-mono text-center">#{todo.id}</div>
            <div className="flex-1 px-4 font-medium text-gray-800 dark:text-gray-200 truncate" title={todo.todo}>
                {todo.todo}
            </div>
            <div className="w-32 flex-shrink-0 px-4 flex items-center justify-center">
                {todo.completed ? (
                    <span className="flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Done
                    </span>
                ) : (
                    <span className="flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                        <Circle className="w-3 h-3 mr-1" />
                        Pending
                    </span>
                )}
            </div>
            <div className="w-24 flex-shrink-0 px-4 flex items-center justify-center text-gray-500 dark:text-gray-400">
                <User className="w-3 h-3 mr-1" />
                {todo.userId}
            </div>
            <div className="w-24 flex-shrink-0 px-4 flex items-center justify-center">
                <button
                    onClick={() => onView(todo.id)}
                    className="p-1.5 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded-lg transition-colors"
                    title="View Details"
                >
                    <Eye className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export const TodosTable: FC<TodosTableProps> = ({ todos, loading, hasMore, onLoadMore }) => {
    const lastLoadedIndex = useRef<number>(-1);
    const navigate = useNavigate();

    const handleView = (id: number) => {
        navigate(`/todo/${id}`);
    };

    // Correct signature: receives visibleRows range as first argument
    const onRowsRendered = (visibleRows: { startIndex: number; stopIndex: number }) => {
        const { stopIndex } = visibleRows;
        if (hasMore && !loading && stopIndex >= todos.length - 5) {
            if (lastLoadedIndex.current < todos.length) {
                lastLoadedIndex.current = todos.length;
                onLoadMore();
            }
        }
    };

    useEffect(() => {
        // If todos length increased, we allow loading again
    }, [todos.length]);

    return (
        <div className="flex flex-col h-full bg-white/30 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden border border-white/20 dark:border-gray-700/50">
            {/* Header */}
            <div className="flex items-center h-12 bg-white/50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 font-semibold text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <div className="w-16 flex-shrink-0 px-4 text-center">ID</div>
                <div className="flex-1 px-4">Task</div>
                <div className="w-32 flex-shrink-0 px-4 text-center">Status</div>
                <div className="w-24 flex-shrink-0 px-4 text-center">User ID</div>
                <div className="w-24 flex-shrink-0 px-4 text-center">Actions</div>
            </div>

            {/* Body with Virtualization */}
            <div className="flex-1">
                <AutoSizer renderProp={({ height, width }) => {
                    if (height === undefined || width === undefined) return null;
                    return (
                        <div style={{ height, width }}>
                            <List
                                style={{ height, width }}
                                rowCount={todos.length}
                                rowHeight={50}
                                rowComponent={Row}
                                rowProps={{ todos, loading, hasMore, onLoadMore, onView: handleView }}
                                onRowsRendered={onRowsRendered}
                            />
                        </div>
                    );
                }} />

                {
                    loading && (
                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-blue-500/10 backdrop-blur-sm text-center text-xs text-blue-600 dark:text-blue-400 font-medium animate-pulse">
                            Loading more todos...
                        </div>
                    )
                }

                {
                    !hasMore && todos.length > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gray-50/80 dark:bg-gray-800/80 backdrop-blur-sm text-center text-xs text-gray-400 font-medium">
                            All tasks loaded
                        </div>
                    )
                }

                {
                    todos.length === 0 && !loading && (
                        <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                            No todos found.
                        </div>
                    )
                }
            </div>
        </div>
    );
};

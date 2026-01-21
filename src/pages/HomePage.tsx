import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import { SearchBar } from '../components/SearchBar';
import { TodosTable } from '../components/TodosTable';
import { CheckSquare } from 'lucide-react';

export const HomePage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const { todos, loading, hasMore, loadNextPage, total, error } = useTodos(searchQuery);

    return (
        <div className="h-screen w-full bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 text-gray-900 dark:text-gray-100 flex flex-col overflow-hidden">

            {/* Header Section */}
            <header className="flex-shrink-0 px-6 py-5 border-b border-white/20 dark:border-gray-700/50 bg-white/10 dark:bg-black/10 backdrop-blur-md">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
                            <CheckSquare className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                                Todo Master
                            </h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium ml-0.5">
                                {total} tasks available
                            </p>
                        </div>
                    </div>

                    <div className="w-full md:w-auto">
                        <SearchBar onSearch={setSearchQuery} />
                    </div>
                </div>
            </header>

            {error && (
                <div className="p-4 mx-auto max-w-7xl w-full">
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 p-4 rounded-lg flex items-center justify-between">
                        <span>Error: {error}</span>
                        <button onClick={() => window.location.reload()} className="px-3 py-1 bg-red-100 dark:bg-red-800 hover:bg-red-200 dark:hover:bg-red-700 rounded text-sm transition-colors">
                            Retry
                        </button>
                    </div>
                </div>
            )}

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden p-4 md:p-6 max-w-7xl mx-auto w-full">
                <div className="flex-1 w-full relative">
                    <TodosTable
                        todos={todos}
                        loading={loading}
                        hasMore={hasMore}
                        onLoadMore={loadNextPage}
                    />
                </div>
            </main>

        </div>
    );
};

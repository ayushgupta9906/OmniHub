'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Database, GitBranch, GitCommit, GitPullRequest, Plus, Search, LogOut, Bell, Settings, Menu, X, FolderGit2, Code, Clock } from 'lucide-react';
import { authService } from '@/lib/auth';

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [showCreateRepo, setShowCreateRepo] = useState(false);
    const [showCommits, setShowCommits] = useState(false);
    const [repoName, setRepoName] = useState('');
    const [repositories, setRepositories] = useState([
        { id: 1, name: 'users-database', branches: 3, commits: 45, lastUpdate: '2 hours ago' },
        { id: 2, name: 'products-db', branches: 5, commits: 78, lastUpdate: '5 hours ago' },
        { id: 3, name: 'orders-database', branches: 2, commits: 33, lastUpdate: '1 day ago' },
    ]);
    const [commits, setCommits] = useState([
        { id: 1, message: 'Added new user table column', author: 'Demo User', time: '2 hours ago', hash: 'a3f4b2c' },
        { id: 2, message: 'Updated product schema', author: 'John Doe', time: '5 hours ago', hash: 'b7e9d1f' },
        { id: 3, message: 'Fixed foreign key constraint', author: 'Jane Smith', time: '1 day ago', hash: 'c2a8e4d' },
    ]);

    useEffect(() => {
        if (!authService.isAuthenticated()) {
            router.push('/login');
            return;
        }
        setUser(authService.getUser());
    }, [router]);

    const handleLogout = async () => {
        await authService.logout();
        router.push('/login');
    };

    const handleCreateRepo = () => {
        if (repoName.trim()) {
            const newRepo = {
                id: repositories.length + 1,
                name: repoName,
                branches: 1,
                commits: 0,
                lastUpdate: 'Just now'
            };
            setRepositories([newRepo, ...repositories]);
            setRepoName('');
            setShowCreateRepo(false);
        }
    };

    if (!user) return null;

    const stats = [
        { label: 'Repositories', value: repositories.length.toString(), icon: Database, color: 'from-indigo-500 to-purple-600' },
        { label: 'Branches', value: '24', icon: GitBranch, color: 'from-pink-500 to-rose-500' },
        { label: 'Commits', value: '156', icon: GitCommit, color: 'from-blue-500 to-cyan-500' },
        { label: 'Pull Requests', value: '8', icon: GitPullRequest, color: 'from-green-500 to-emerald-500' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Top Navbar */}
            <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
                <div className="px-4 py-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                                OmniHub
                            </h1>
                        </div>

                        <div className="flex-1 max-w-2xl mx-8">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search repositories..."
                                    className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative">
                                <Bell className="w-6 h-6" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                <Settings className="w-6 h-6" />
                            </button>
                            <div className="flex items-center gap-2 pl-3 border-l border-gray-200 dark:border-gray-700">
                                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                    {user.name.charAt(0)}
                                </div>
                                <span className="font-medium">{user.name}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="flex">
                {/* Sidebar */}
                {sidebarOpen && (
                    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen p-4 animate-slideIn">
                        <nav className="space-y-2">
                            <Link
                                href="/dashboard"
                                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium"
                            >
                                <Database className="w-5 h-5" />
                                Dashboard
                            </Link>
                            <Link
                                href="/dashboard/repositories"
                                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                <FolderGit2 className="w-5 h-5" />
                                Repositories
                            </Link>
                            <Link
                                href="/dashboard/pull-requests"
                                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                <GitPullRequest className="w-5 h-5" />
                                Pull Requests
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors mt-8"
                            >
                                <LogOut className="w-5 h-5" />
                                Logout
                            </button>
                        </nav>
                    </aside>
                )}

                {/* Main Content */}
                <main className="flex-1 p-8">
                    <div className="max-w-7xl mx-auto">
                        {/* Welcome Section */}
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                Welcome back, {user.name}! 👋
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Here's what's happening with your databases today.
                            </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="card p-6 animate-fadeIn" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 bg-gradient-to-r ${stat.color} rounded-lg`}>
                                            <stat.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <span className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</span>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Quick Actions */}
                        <div className="card p-6 mb-8">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <button
                                    onClick={() => setShowCreateRepo(true)}
                                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
                                >
                                    <Plus className="w-5 h-5" />
                                    <span className="font-semibold">New Repository</span>
                                </button>
                                <button className="flex items-center gap-3 p-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
                                    <GitBranch className="w-5 h-5" />
                                    <span className="font-semibold">Create Branch</span>
                                </button>
                                <button
                                    onClick={() => setShowCommits(true)}
                                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
                                >
                                    <GitCommit className="w-5 h-5" />
                                    <span className="font-semibold">View Commits</span>
                                </button>
                            </div>
                        </div>

                        {/* Repositories List */}
                        <div className="card p-6 mb-8">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Repositories</h3>
                            <div className="space-y-3">
                                {repositories.map((repo) => (
                                    <div key={repo.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-md transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg">
                                                <Database className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900 dark:text-white">{repo.name}</h4>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                                    {repo.branches} branches • {repo.commits} commits • Updated {repo.lastUpdate}
                                                </p>
                                            </div>
                                        </div>
                                        <button className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors">
                                            View
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Create Repository Modal */}
            {showCreateRepo && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowCreateRepo(false)}>
                    <div className="card-glass p-8 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-2xl font-bold text-white mb-6">Create New Repository</h3>
                        <input
                            type="text"
                            value={repoName}
                            onChange={(e) => setRepoName(e.target.value)}
                            placeholder="Repository name"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 mb-6"
                        />
                        <div className="flex gap-3">
                            <button
                                onClick={handleCreateRepo}
                                className="flex-1 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-white/90 transition-all"
                            >
                                Create
                            </button>
                            <button
                                onClick={() => setShowCreateRepo(false)}
                                className="flex-1 py-3 bg-white/10 border border-white/20 text-white rounded-lg font-semibold hover:bg-white/20 transition-all"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Commits Modal */}
            {showCommits && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowCommits(false)}>
                    <div className="card-glass p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-2xl font-bold text-white mb-6">Recent Commits</h3>
                        <div className="space-y-4">
                            {commits.map((commit) => (
                                <div key={commit.id} className="p-4 bg-white/10 border border-white/20 rounded-lg">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex items-center gap-3">
                                            <Code className="w-5 h-5 text-white/70" />
                                            <span className="font-mono text-sm text-white/70">{commit.hash}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-white/70 text-sm">
                                            <Clock className="w-4 h-4" />
                                            {commit.time}
                                        </div>
                                    </div>
                                    <p className="text-white font-medium mb-1">{commit.message}</p>
                                    <p className="text-white/60 text-sm">by {commit.author}</p>
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => setShowCommits(false)}
                            className="w-full mt-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-white/90 transition-all"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

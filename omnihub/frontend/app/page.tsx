import Link from 'next/link';
import { Database, GitBranch, GitCommit, GitPullRequest, ArrowRight, Zap, Shield, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center gradient-hero relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto animate-fadeIn">
          <div className="flex items-center justify-center mb-6">
            <Database className="w-20 h-20 text-white animate-pulse" />
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
            OmniHub
          </h1>

          <p className="text-2xl md:text-3xl text-white/90 mb-4 font-semibold">
            Git for Databases
          </p>

          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Version control for SQL databases. Branch, commit, diff, and merge your database changes with the power of Git.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/register"
              className="px-8 py-4 bg-white text-indigo-600 rounded-full font-bold text-lg hover:bg-white/90 transition-all transform hover:scale-105 active:scale-95 shadow-2xl flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white border-2 border-white/30 rounded-full font-bold text-lg hover:bg-white/20 transition-all transform hover:scale-105 active:scale-95"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Powerful Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="inline-flex p-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-4">
                <GitBranch className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Branching</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Create independent database timelines. Experiment without affecting production.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="inline-flex p-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full mb-4">
                <GitCommit className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Commits</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Version control for schema and data changes. Track every modification.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="inline-flex p-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mb-4">
                <GitPullRequest className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Pull Requests</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Review and merge database changes collaboratively with your team.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="inline-flex p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Fast & Efficient</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Optimized for performance. Handle large databases with ease.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="inline-flex p-4 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Secure</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Enterprise-grade security with JWT authentication and role-based access.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="inline-flex p-4 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Team Collaboration</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Work together seamlessly. Manage teams and permissions effortlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to revolutionize your database workflow?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of developers using OmniHub for database version control.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 rounded-full font-bold text-lg hover:bg-white/90 transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
          >
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

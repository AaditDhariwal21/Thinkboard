import React from 'react';
import { Link } from 'react-router';
import { PlusIcon, FileTextIcon, ShieldIcon, ZapIcon } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="text-center py-20 px-4">
        <h1 className="text-6xl font-bold text-white mb-6">
          ThinkBoard
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Your personal note-taking companion. Organize your thoughts, capture ideas, and never lose track of what matters.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/register" 
            className="btn btn-primary btn-lg px-8 py-3 text-lg"
          >
            Get Started
          </Link>
          <Link 
            to="/login" 
            className="btn btn-ghost btn-lg px-8 py-3 text-lg text-white hover:bg-white/10"
          >
            Sign In
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Why Choose ThinkBoard?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileTextIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Easy Note Taking</h3>
            <p className="text-gray-300">
              Create, edit, and organize your notes with our intuitive interface. Never lose an idea again.
            </p>
          </div>

          <div className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Secure & Private</h3>
            <p className="text-gray-300">
              Your notes are encrypted and secure. Only you have access to your personal thoughts and ideas.
            </p>
          </div>

          <div className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ZapIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Lightning Fast</h3>
            <p className="text-gray-300">
              Built for speed and performance. Access your notes instantly, anywhere, anytime.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center py-16 px-4">
        <h2 className="text-3xl font-bold text-white mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-gray-300 mb-8 max-w-xl mx-auto">
          Join thousands of users who trust ThinkBoard to organize their thoughts and boost their productivity.
        </p>
        <Link 
          to="/register" 
          className="btn btn-primary btn-lg px-8 py-3 text-lg"
        >
          Create Your Account
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;

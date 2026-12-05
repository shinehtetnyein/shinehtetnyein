import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <section className="min-h-screen bg-[#080A12] text-[#F8FAFC] flex items-center justify-center px-5">
      <div className="max-w-lg text-center space-y-6">
        <p className="text-xs font-mono tracking-widest uppercase text-[#A78BFA]">
          Error 404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
          Page Not Found
        </h1>
        <p className="text-base text-[#94A3B8] leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#6366F1] hover:bg-[#5558E6] text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      '404 Error: User attempted to access non-existent route:',
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper px-6">
      <div className="text-center max-w-md">
        <p className="text-xs uppercase tracking-[0.12em] text-ink-faint mb-3">404</p>
        <h1 className="font-serif text-3xl text-ink mb-3">Page not found</h1>
        <p className="text-sm text-ink-muted mb-6">
          The page you are looking for doesn’t exist or may have moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface text-xs font-medium text-ink hover:border-ink/40 transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Return home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

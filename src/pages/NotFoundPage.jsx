import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl font-extrabold text-blue-600/20 font-heading">404</div>
      <h1 className="text-2xl font-extrabold text-slate-800 font-heading mt-4">Page Not Found</h1>
      <p className="text-slate-400 text-sm mt-2 max-w-md font-medium">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-blue-500/20"
      >
        Go Home
      </Link>
    </div>
  )
}

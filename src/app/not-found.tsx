import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-20 bg-ivory-50">
      <div className="max-w-md w-full text-center space-y-5 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <span className="inline-block px-3 py-1 rounded-full bg-navy-900 text-gold-400 text-xs font-bold">
          404 — Page Not Found
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
          Page Could Not Be Found
        </h1>
        <p className="text-sm text-slate-600">
          The page you are looking for may have moved or does not exist on the SEACET portal.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-royal-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact-us"
            className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

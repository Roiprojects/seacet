"use client";

import React from "react";
import { X, Download, ExternalLink } from "lucide-react";

export default function PdfViewerModal({
  url,
  title,
  onClose,
}: {
  url: string | null;
  title?: string;
  onClose: () => void;
}) {
  if (!url) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-navy-900 text-white px-5 py-3.5 flex items-center justify-between gap-4">
          <h3 className="font-semibold text-sm sm:text-base truncate">
            {title || "Document Viewer"}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={url}
              download
              className="px-3 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Tab</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close document viewer"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <iframe
          src={url}
          title={title || "PDF Preview"}
          className="flex-1 w-full bg-slate-100"
        />
      </div>
    </div>
  );
}

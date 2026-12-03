import { ChevronLeft, ChevronRight } from "lucide-react";
import { btnSecondary } from "./styles";

export default function Pagination({ page, totalPages, total, limit, onChange }) {
  if (total === 0) return null;
  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-6 py-4 sm:flex-row">
      <p className="text-sm text-slate-500">
        Showing <b className="text-slate-700">{from}-{to}</b> of <b className="text-slate-700">{total}</b>
      </p>
      <div className="flex items-center gap-3">
        <button disabled={page <= 1} onClick={() => onChange(page - 1)} className={`${btnSecondary} px-3! disabled:opacity-40`} aria-label="Previous page">
          <ChevronLeft size={16} />
        </button>
        <span className="text-sm text-slate-600">Page {page} of {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => onChange(page + 1)} className={`${btnSecondary} px-3! disabled:opacity-40`} aria-label="Next page">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
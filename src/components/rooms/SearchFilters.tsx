export function SearchFilters() {
  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Search rooms..."
        className="flex-1 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-chrome-500 focus:outline-none focus:border-emerald-500 text-sm"
      />
    </div>
  );
}

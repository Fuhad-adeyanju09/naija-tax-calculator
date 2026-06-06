export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-white border-b border-[#E5E7EB] flex items-center px-4">
      <div className="max-w-xl mx-auto w-full flex items-center justify-between">
        <span className="text-xl font-bold leading-none">
          <span className="text-[#008751]">Naija</span>
          <span className="text-[#111827]">Tax</span>
          <span className="text-[#F5A623]">.</span>
        </span>
        <span className="bg-[#E8F5EE] text-[#008751] text-xs font-medium px-3 py-1 rounded-full">
          Free Tool
        </span>
      </div>
    </header>
  );
}

const TABS = [
  { id: "paye", label: "PAYE" },
  { id: "vat",  label: "VAT"  },
  { id: "wht",  label: "WHT"  },
];

export default function TabBar({ activeTab, onTabChange }) {
  return (
    <nav className="sticky top-14 z-40 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-xl mx-auto flex">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={[
                "flex-1 py-3 text-sm font-medium transition-colors duration-150 border-b-2",
                isActive
                  ? "text-[#008751] font-semibold border-[#008751]"
                  : "text-[#6B7280] border-transparent hover:text-[#111827]",
              ].join(" ")}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

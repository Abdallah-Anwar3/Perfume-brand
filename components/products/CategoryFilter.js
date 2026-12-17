export default function CategoryFilter({ categories, selected, onSelect }) {
  if (categories.length <= 1) return null;

  return (
    <div
      role="group"
      aria-label="تصفية حسب الفئة"
      className="mb-8 flex flex-wrap justify-center gap-2"
    >
      {categories.map((category) => {
        const isSelected = category === selected;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(category)}
            className={`rounded-full border px-5 py-2 transition ${
              isSelected
                ? "border-gold bg-burgundy font-bold text-cream"
                : "border-chocolate hover:bg-chocolate hover:text-cream"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

type Restaurant = {
  id: string;
  name: string;
  emoji: string;
};

type RestaurantSelectorProps = {
  restaurants: Restaurant[];
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
};

export default function RestaurantSelector({
  restaurants,
  selectedIds,
  onChange,
}: RestaurantSelectorProps) {
  const toggleRestaurant = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((restaurantId) => restaurantId !== id));
      return;
    }

    onChange([...selectedIds, id]);
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {restaurants.map((restaurant) => {
        const isSelected = selectedIds.includes(restaurant.id);

        return (
          <button
            key={restaurant.id}
            type="button"
            onClick={() => toggleRestaurant(restaurant.id)}
            className={`cursor-pointer flex items-center gap-3 rounded-2xl border px-4 py-4 text-left shadow-sm transition ${
              isSelected
                ? "border-pink-400 bg-pink-50"
                : "border-slate-200 bg-white hover:border-pink-200 hover:bg-pink-50/50"
            }`}
          >
            <span className="text-2xl">{restaurant.emoji}</span>
            <span className="font-medium text-slate-800">{restaurant.name}</span>
          </button>
        );
      })}
    </div>
  );
}
type CustomSuggestionFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function CustomSuggestionField({
  value,
  onChange,
}: CustomSuggestionFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">
        Outro restaurante
      </label>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Diz me outras opções :]"
        className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none transition focus:border-pink-300 focus:ring-4 focus:ring-pink-100"
      />
    </div>
  );
}
interface FilterButtonProps {
  label: string;
  onClick?: () => void;
  active?: boolean;
}

export default function FilterButton({
  label,
  onClick,
  active = false,
}: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        active
          ? "bg-blue-500 text-white"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {label}
    </button>
  );
}

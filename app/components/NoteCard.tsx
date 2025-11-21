interface NoteCardProps {
  title: string;
  content: string | string[];
  status: "active" | "completed"; // red or green dot
}

export default function NoteCard({ title, content, status }: NoteCardProps) {
  const dotColor = status === "active" ? "bg-red-500" : "bg-green-500";

  const renderContent = () => {
    if (Array.isArray(content)) {
      return (
        <div className="text-sm text-gray-700 font-mono leading-relaxed">
          {content.map((item, index) => (
            <div key={index} className={item.startsWith("•") ? "ml-4" : ""}>
              {item}
            </div>
          ))}
        </div>
      );
    }
    return (
      <p className="text-sm text-gray-700 font-mono leading-relaxed">
        {content}
      </p>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 relative min-h-[120px] flex flex-col">
      {/* Status dot */}
      <div
        className={`absolute top-3 right-3 w-2.5 h-2.5 rounded-full ${dotColor}`}
      />

      {/* Title */}
      <h3 className="font-semibold text-base mb-2 pr-6 text-gray-900">
        {title}
      </h3>

      {/* Content */}
      <div className="text-sm text-gray-600 flex-1">{renderContent()}</div>
      {/* TODO: pass onComplete and onDelete from parent component */}
      {/* Actions */}
      <div className="flex justify-end mt-auto pt-2 gap-5">
        <button className="text-sm text-gray-500 hover:opacity-70 px-2 py-1 cursor-pointer rounded-md bg-gray-100">
          ✔
        </button>
        <button className="text-sm text-gray-500 hover:opacity-70 px-2 py-1 cursor-pointer rounded-md bg-gray-100">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

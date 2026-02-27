export default function EmptyState({ title, message, icon }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
      {icon && <span className="mb-4 text-6xl">{icon}</span>}
      <h3 className="mb-2 text-xl font-semibold text-gray-600">{title}</h3>
      {message && <p className="text-sm">{message}</p>}
    </div>
  );
}

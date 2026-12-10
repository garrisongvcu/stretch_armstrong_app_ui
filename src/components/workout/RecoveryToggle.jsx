export default function RecoveryToggle({ mode, onChange }) {
  const isLow = mode === "lowRecovery";

  return (
    <div
      className={`flex items-center justify-between p-4 font-bold ${
        isLow ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
      }`}
    >
      <span>{isLow ? "Low recovery day" : "Standard day"}</span>
      <button
        type="button"
        className="bg-white px-3 py-2 font-normal text-gray-900"
        onClick={() => onChange(isLow ? "standard" : "lowRecovery")}
      >
        Switch to {isLow ? "standard" : "low recovery"}
      </button>
    </div>
  );
}
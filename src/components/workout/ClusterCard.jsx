export default function ClusterCard({ cluster, exercises, showNote }) {
  return (
    <section className="bg-gray-100 p-4">
      <h3 className="text-lg font-bold">{cluster.name}</h3>
      {cluster.minutes ? (
        <p className="text-sm text-gray-600">{cluster.minutes} min</p>
      ) : null}
      {cluster.target ? (
        <p className="text-sm text-gray-600">
          {cluster.target.sets} sets x {cluster.target.reps} reps
        </p>
      ) : null}
      {showNote && cluster.lowRecoveryNote ? (
        <p className="mt-1 text-sm italic text-red-800">
          {cluster.lowRecoveryNote}
        </p>
      ) : null}
      <ul className="mt-2 list-disc pl-6">
        {exercises.map((exercise) => (
          <li key={exercise}>{exercise}</li>
        ))}
      </ul>
    </section>
  );
}
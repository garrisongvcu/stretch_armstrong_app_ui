export default function ClusterCard({ cluster }) {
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
      <ul className="mt-2 list-disc pl-6">
        {cluster.standard.map((exercise) => (
          <li key={exercise}>{exercise}</li>
        ))}
      </ul>
    </section>
  );
}
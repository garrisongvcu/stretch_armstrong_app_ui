export default function ClusterCard({ cluster }) {
  return (
    <section className="cluster">
      <h3>{cluster.name}</h3>
      {cluster.minutes ? <p>{cluster.minutes} min</p> : null}
      {cluster.target ? (
        <p>
          {cluster.target.sets} sets x {cluster.target.reps} reps
        </p>
      ) : null}
      <ul>
        {cluster.standard.map((exercise) => (
          <li key={exercise}>{exercise}</li>
        ))}
      </ul>
    </section>
  );
}
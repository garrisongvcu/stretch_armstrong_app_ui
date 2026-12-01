import todayWorkout from "../components/workout/workoutData";

export default function Workout() {
  return (
    <>
      <h2>Workout</h2>
      <ul>
        {todayWorkout.clusters.map((cluster) => (
          <li key={cluster.id}>{cluster.name}</li>
        ))}
      </ul>
    </>
  );
}
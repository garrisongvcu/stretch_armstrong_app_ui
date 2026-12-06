import todayWorkout from "../components/workout/workoutData";
import ClusterCard from "../components/workout/ClusterCard";

export default function Workout() {
  return (
    <>
      <h2>Workout</h2>
      {todayWorkout.clusters.map((cluster) => (
        <ClusterCard key={cluster.id} cluster={cluster} />
      ))}
    </>
  );
}
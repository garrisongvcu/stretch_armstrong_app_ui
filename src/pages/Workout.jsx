import todayWorkout from "../components/workout/workoutData";
import ClusterCard from "../components/workout/ClusterCard";

export default function Workout() {
  return (
    <div>
      <h2 className="font-bold">Workout</h2>
      <div className="mt-4 space-y-4">
        {todayWorkout.clusters.map((cluster) => (
          <ClusterCard key={cluster.id} cluster={cluster} />
        ))}
      </div>
    </div>
  );
}
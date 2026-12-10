import todayWorkout from "../components/workout/workoutData";
import WorkoutExerciseList from "../components/workout/WorkoutExerciseList";

export default function Workout() {
  return (
    <div>
      <h2 className="font-bold">Workout</h2>
      <WorkoutExerciseList initialData={todayWorkout} />
    </div>
  );
}
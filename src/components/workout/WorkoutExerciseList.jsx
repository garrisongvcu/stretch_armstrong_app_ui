import { useState } from "react";
import ClusterCard from "./ClusterCard";
import RecoveryToggle from "./RecoveryToggle";

export default function WorkoutExerciseList({ initialData }) {
  const [mode, setMode] = useState("standard");

  return (
    <div className="mt-4 space-y-4">
      <RecoveryToggle mode={mode} onChange={setMode} />
      {initialData.clusters.map((cluster) => {
        const exercises =
          mode === "lowRecovery" && cluster.lowRecovery
            ? cluster.lowRecovery
            : cluster.standard;

        return (
          <ClusterCard
            key={cluster.id}
            cluster={cluster}
            exercises={exercises}
            showNote={mode === "lowRecovery"}
          />
        );
      })}
    </div>
  );
}
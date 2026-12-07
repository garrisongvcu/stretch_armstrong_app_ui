const todayWorkout = {
  date: "2026-11-30",
  clusters: [
    {
      id: "warmup",
      name: "Warm-Up",
      minutes: 10,
      standard: ["Foam Roll", "90/90s", "Couch stretch"],
      lowRecovery: [
        "Massage Gun",
        "Body weight squats",
        "Adductor rocks",
        "Shoulder extension",
        "Childs pose",
      ],
    },
    {
      id: "dynamic-warmup",
      name: "Dynamic Warm-Up",
      minutes: 10,
      standard: [
        "Drummer boys",
        "Glute kicks",
        "High skips",
        "Backwards run",
        "Bear crawl",
        "Rev. bear crawl",
      ],
      lowRecovery: null,
    },
    {
      id: "power",
      name: "Power",
      minutes: 10,
      standard: ["Overhead slam to ground", "Shotput", "Box jumps"],
      lowRecovery: null,
    },
    {
      id: "strength-1",
      name: "Strength: Cluster 1",
      target: { sets: 3, reps: 8 },
      standard: ["SSB Squat", "TRX Row", "Overhead press"],
      lowRecovery: null,
      lowRecoveryNote: "Low recovery day: use reduced weights.",
    },
  ],
};

export default todayWorkout;
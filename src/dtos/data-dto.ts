export interface WorkoutDto {
  id: string;
  workoutImage: string;
  workoutName: string;
  targetMuscle: string;
}

export interface CurrentWorkoutDto{
  id: string,
  // startTime: string;
  // endTime:string;
  // timeTaken: string;
  repCount:number;
}

export interface WorkoutDataDto{
  id: string;
  workoutName: string;
  totalReps: number;
}
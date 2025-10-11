import { WorkoutDto } from "./data-dto";

export interface WorkoutPropDto {
  propData: WorkoutDto;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  clickHandler: (param: any) => void;
}

export interface CurrentWorkoutPropDto {
  selectedWorkout: WorkoutDto;
}
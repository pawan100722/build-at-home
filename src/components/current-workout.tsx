import '../styles/current-workout.css';
import { CurrentWorkoutPropDto } from "../dtos/components-dto";
export const CurrentWorkout = ({ selectedWorkout }: CurrentWorkoutPropDto) => {
  return (
    <div className="current-workout-container">
      {/* { id: "", workoutImage: "", workoutName: "", targetMuscle: "" } */}
      <img src={selectedWorkout.workoutImage} alt={`${selectedWorkout?.workoutName}-image`} className="current-workout-image" />
      <div className="current-workout-details">
      <p className="current-workout-name">{selectedWorkout?.workoutName}</p>
      </div>
    </div>
  );
};



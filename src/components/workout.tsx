import { WorkoutPropDto } from '../dtos/components-dto';
import '../styles/workout.css'

export const Workout = ({
  propData,
  clickHandler: setSelectedWorkout,
}: WorkoutPropDto) => {
  const { workoutImage, workoutName, targetMuscle } = propData;
  return (
    <div
      className="workout-container"
      onClick={() => setSelectedWorkout(propData)}
    >
      <img
        src={workoutImage}
        alt={`${workoutImage}-image`}
        className="workout-image"
      />
      <div className="workout-text-container">
        <p className="workout-title">{workoutName}</p>
        <p className="workout-target-muscle">{targetMuscle}</p>
      </div>
    </div>
  );
};




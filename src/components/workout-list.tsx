import { useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";

import "../styles/workout-list.css";
import { BackIcon } from "../icons/back-icon.tsx";
import { Workout } from "./workout";
import { WorkoutDto } from "../dtos/data-dto";
import { CurrentWorkout } from "./current-workout.tsx";
export const WorkoutList = () => {
  const initialWorkout: WorkoutDto = useMemo(() => {
    return { id: "", workoutImage: "", workoutName: "", targetMuscle: "" };
  }, []);

  const [isWorkoutSelected, setIsWorkoutSelected] =useState<boolean>(false);
  const [selectedWorkout, setSelectedWorkout] =
    useState<WorkoutDto>(initialWorkout);
  const data: WorkoutDto[] = [
    {
      id: uuidv4(),
      workoutImage:
        "https://www.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F8urtyqugdt2l%2F7DjCv2aBaPIABZ9wosGvJk%2F0d693d9d04fae848feac8779289e2d3c%2Fmobile-leg-exercises.jpg&w=3840&q=85",
      workoutName: "DEMMMMMMMMMMMMMMMMMMOOOOOOOOOOO",
      targetMuscle: "DEMOOOYY",
    },
    {
      id: uuidv4(),
      workoutImage:
        "https://www.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F8urtyqugdt2l%2F7DjCv2aBaPIABZ9wosGvJk%2F0d693d9d04fae848feac8779289e2d3c%2Fmobile-leg-exercises.jpg&w=3840&q=85",
      workoutName: "DEMO2",
      targetMuscle: "DEMOOOYY",
    },
    {
      id: uuidv4(),
      workoutImage:
        "https://www.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F8urtyqugdt2l%2F7DjCv2aBaPIABZ9wosGvJk%2F0d693d9d04fae848feac8779289e2d3c%2Fmobile-leg-exercises.jpg&w=3840&q=85",
      workoutName: "DEMMo 3333",
      targetMuscle: "DEMOOOYY",
    },
    {
      id: uuidv4(),
      workoutImage:
        "https://www.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F8urtyqugdt2l%2F7DjCv2aBaPIABZ9wosGvJk%2F0d693d9d04fae848feac8779289e2d3c%2Fmobile-leg-exercises.jpg&w=3840&q=85",
      workoutName: "DEMMMMMMMMMMMMMMMMMMOOOOOOOOOOO",
      targetMuscle: "DEMOOOYY",
    },
    {
      id: uuidv4(),
      workoutImage:
        "https://www.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F8urtyqugdt2l%2F7DjCv2aBaPIABZ9wosGvJk%2F0d693d9d04fae848feac8779289e2d3c%2Fmobile-leg-exercises.jpg&w=3840&q=85",
      workoutName: "DEMMMMMMMMMMMMMMMMMMOOOOOOOOOOO",
      targetMuscle: "DEMOOOYY",
    },
  ];

  const handleBackClick = () => {
    setSelectedWorkout(initialWorkout);
    setIsWorkoutSelected(false);
  };

  const handleWorkoutSelectClick=(workout: WorkoutDto)=>{
    setSelectedWorkout(workout);
    setIsWorkoutSelected(true);
  }

  return (
    <div className={`workout-list-container`} title="Back">
      <div
        className={`workout-list-back-icon ${isWorkoutSelected?'display-block':'display-none'}`}
        onClick={handleBackClick}
      >
        <BackIcon />
      </div>
      {!isWorkoutSelected &&
        data.map((workout: WorkoutDto) => (
          <Workout
            key={workout?.id}
            propData={{ ...workout }}
            clickHandler={handleWorkoutSelectClick}
          />
        ))}
      {/* {selectedWorkout && <h2>{JSON.stringify(selectedWorkout)}</h2>} */}

      {isWorkoutSelected ? (
        <CurrentWorkout selectedWorkout={selectedWorkout} />
      ) : (
        ""
      )}
    </div>
  );
};

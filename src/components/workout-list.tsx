import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "../styles/workout-list.css";
import { Workout } from "./workout";
import { WorkoutDto } from "../dtos/data-dto";
export const WorkoutList = () => {
  const [selectedWorkout, setSelectedWorkout] = useState<null | WorkoutDto>(null);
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

  return (
    <div className="workout-list-container">
      {!selectedWorkout &&
        data.map((workout: WorkoutDto) => (
          <Workout
            key={workout?.id}
            propData={{ ...workout }}
            clickHandler={setSelectedWorkout}
          />
        ))}
      {/* {selectedWorkout && <h2>{JSON.stringify(selectedWorkout)}</h2>} */}
    </div>
  );
};

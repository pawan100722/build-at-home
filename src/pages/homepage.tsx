import { WorkoutList } from "../components/workout-list.tsx";

export const Homepage = () => {
  return <div className="homepage-container">
    <div className="select-workout">
      <WorkoutList/>
    </div>
  </div>;
};

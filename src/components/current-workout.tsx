import { v4 as uuidv4 } from "uuid";

import '../styles/current-workout.css';
import { CurrentWorkoutPropDto } from "../dtos/components-dto";
import { useEffect, useState } from 'react';
import * as CONSTANT from '../services/CONSTANTS';
import {saveLocalData} from '../services/local-storage-service';
import { CurrentWorkoutDto, WorkoutDataDto } from '../dtos/data-dto';
export const CurrentWorkout = ({ selectedWorkout }: CurrentWorkoutPropDto) => {

  const currentInitialWorkout: CurrentWorkoutDto = {
    id: "",
    repCount: 0,
  };
  
  


  const [totalRep, setTotalRep] = useState<number>(0);
  const [currentRepCount, setCurrentRepCount] = useState<number>(10);
  const [currentWorkoutData, setCurrentWorkoutData]=useState<CurrentWorkoutDto[]>([currentInitialWorkout]);


  useEffect(()=>{
    const workoutData: WorkoutDataDto = {
      id: uuidv4(),
      workoutName: selectedWorkout?.workoutName,
      totalReps: totalRep,
    };

    saveLocalData(CONSTANT.L_S_WORKOUT_DATA_KEY, [workoutData]);
  },[totalRep])


  //Used to show the prev rep count
  const prevReps = currentWorkoutData[currentWorkoutData.length-1].repCount;


  


  const handleRepIncClick=()=>{
    setCurrentRepCount((prev)=> prev+1)
  };

  const handleRepDecClick=()=>{
    setCurrentRepCount(prev=> prev!=1?prev-1:10)
  };

  const handleCompleteSetClick=()=>{
    setCurrentWorkoutData(prev=>([...prev,{id: uuidv4(), repCount:currentRepCount}]));
    setTotalRep(prev=> prev+currentRepCount);
  };

  return (
    <div className="current-workout-container">
      <img
        src={selectedWorkout.workoutImage}
        alt={`${selectedWorkout?.workoutName}-image`}
        className="current-workout-image"
      />
      <div className="current-workout-details">
        <p className="current-workout-name">{selectedWorkout?.workoutName}</p>
        <p className="current-workout-total-rep">Total Reps:{totalRep}</p>
        <p className="current-workout-prev-rep">Pev Reps:{prevReps}</p>
        <div className="current-workout-select-reps-container">
          <div
            className="current-workout-dec-rep-button"
            onClick={handleRepDecClick}
          >
            ◀️
          </div>
          <div className="current-workout-reps-dec">
            {currentRepCount != 1 ? currentRepCount - 1 : 10}
          </div>
          <div className="current-workout-reps-curr">{currentRepCount}</div>
          <div className="current-workout-reps-inc">{currentRepCount + 1}</div>
          <div
            className="current-workout-inc-rep-button"
            onClick={handleRepIncClick}
          >
            ▶️
          </div>
        </div>
        <button className="complete-set-button"
         onClick={handleCompleteSetClick}
        >Complete Set</button>
      </div>
    </div>
  );
};



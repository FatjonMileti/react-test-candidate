import { clsx } from "clsx"
import { styled } from "styled-components"
import type { TaskStatusType } from "../App";

interface CardProps {
    className?: string;
    TaskStatus: TaskStatusType;
    NumberOfTasks: number;
}

export const Card = styled( ({className, TaskStatus, NumberOfTasks}: CardProps) => {

  const BgColor = {
    new: "#EE8A35",
    in_progress: "#F6CB52",
    on_hold: "#E9C466",
    canceled: "#E75651",
    completed: "#7AC14D"
  }

    return (
        <div className = {clsx(className, "card")}>
            {/* Typagraphy component */}
           <p>{TaskStatus}</p>
           <p>{NumberOfTasks}</p>
        </div>
    )
})`

    &.card {
        display: flex;
        flex-direction: column;
        flex-basis: 360px;
        justify-content: center;
        align-content: space-around;
        padding: 80px 30px;
        border-radius: 5px;
        background-color: #EE8A35;
        color: #FFF;
     }

`
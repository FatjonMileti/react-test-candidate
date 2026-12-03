import { styled } from "styled-components"
import clsx from 'clsx';
import { Card } from "../components/Card";
import type { ITask } from "../App";

interface IDashboard {
    className?: string,
    tasks: ITask[],

}

export const Dashboard = styled( ({className, tasks}: IDashboard) => {
    const newTasks = tasks.filter((task) => task.status === "New");
    const inProgressTasks = tasks.filter((task) => task.status === "In Progress");
    const onHoldTasks = tasks.filter((task) => task.status === "On Hold");
    const canceledTasks = tasks.filter((task) => task.status === "On Hold");
    const completedTasks = tasks.filter((task) => task.status === "On Hold");
    return (
        <div className = {clsx(className, "navbar")}>
            {newTasks.map((task, idx) => 
                <Card TaskStatus={task.status} NumberOfTasks={idx} />)
            }
            {inProgressTasks.map((task, idx) => 
                <Card TaskStatus={task.status} NumberOfTasks={idx} />)
            }
            {onHoldTasks.map((task, idx) => 
                <Card TaskStatus={task.status} NumberOfTasks={idx} />)
            }
            {canceledTasks.map((task, idx) => 
                <Card TaskStatus={task.status} NumberOfTasks={idx}/>)
            }
            {completedTasks.map((task, idx) => 
                <Card TaskStatus={task.status} NumberOfTasks={idx}/>)
            }
        </div>
    )
})`
    &.navbar {
     display: flex;
     margin-top: 80px;
     margin-left: 30px;
     margin-right: 30px;
     height: 110px;
     gap: 5px;
     border-radius: 5px;
    }
`
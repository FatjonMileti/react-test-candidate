import {Dashboard} from "./pages/Dashboard"

export type TaskStatusType = "New" | "In Progress" | "On Hold" | "Canceled" | "Completed"

export interface ITask {
  id: number,
  title: string,
  category: string,
  assignedTo: string,
  status: TaskStatusType,
  notes: string
}

const Tasks: ITask[] = [
  {
    id: 1,
    title: "tast 1",
    category: "category tsk1",
    assignedTo: "user 1",
    status: "New",
    notes: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
  },
  {
    id: 2,
    title: "tast 2",
    category: "category tsk2",
    assignedTo: "user 2",
    status: "In Progress",
    notes: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
  },
  {
    id: 3,
    title: "tast 3",
    category: "category tsk3",
    assignedTo: "user 3",
    status: "On Hold",
    notes: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
  },
  {
    id: 4,
    title: "tast 4",
    category: "category tsk4",
    assignedTo: "user 4",
    status: "Completed",
    notes: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
  }
]


function App() {

  return (
    <Dashboard tasks={Tasks}/>
  )
}

export default App
import {  useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";

const TaskList = () => {

    const { tasks } = useContext(TaskContext);  
    return (
        <ul className="collection">
            {tasks.map((task) => (  
                <TaskItem key={task.id} task={task} />
            ))}
        </ul>
    )
}   
export default TaskList

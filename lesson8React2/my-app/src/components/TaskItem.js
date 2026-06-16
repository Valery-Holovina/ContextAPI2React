import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskItem = ({ task }) => {

    const { removeTask, completeTask } = useContext(TaskContext);
    return (
        <li className={`collection-item ${task.completed ? 'completed' : ''}`}>
            <span>{task.text}</span>
            <div>
                <button

                    className="btn-small waves-effect waves-light"

                    onClick={() => completeTask(task.id)}
                >
                    {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button
                    className="btn-small red waves-effect waves-light"
                    onClick={() => removeTask(task.id)}
                >

                    Delete
                </button>
            </div>
        </li>
    )
}
export default TaskItem

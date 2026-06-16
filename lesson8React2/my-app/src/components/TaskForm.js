import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";


const TaskForm = () => {

    const { addTask } = useContext(TaskContext);
    const [text, setText] = useState('');

    const handleChange = (e) => {
        setText(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() !== '') {
            addTask(text);
            setText('');
        }
    }

    return (
        <div className="card">
            <div className="card-content">
                <span className="card-title">Додати задачу</span>

                <form onSubmit={handleSubmit}>
                    <div className="input-field">
                        <input
                            id="task_text"
                            type="text"
                            value={text}
                            onChange={handleChange}
                            className="validate"
                            placeholder="Введіть назву задачі"
                        />
                        <label className="active" htmlFor="task_text">
                            Нова задача
                        </label>
                    </div>

                    <button
                        className="btn waves-effect waves-light"
                        type="submit"
                    >
                        Додати
                        <i className="material-icons right">send</i>
                    </button>
                </form>
            </div>
        </div>
    );
}
export default TaskForm;

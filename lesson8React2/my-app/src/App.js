import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { TaskProvider } from './context/TaskContext';

function App() {
  return (
    <TaskProvider>
      <div className="App">
        <h1>L10. Context API </h1>
        <hr />
        <a className="waves-effect waves-light btn">button</a>
        <hr />
        <h3>Tasks:</h3>
        <div className="row">
          <div className="col s12 m6">
            <TaskForm />
          </div>
          <div className="col s12 m6">  
            <TaskList />
          </div>
        </div>
      </div>
    </TaskProvider>

  );
}

export default App;

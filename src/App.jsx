import { useState } from "react"; // Importar useState desde React
import "./App.css"; // Importar estilos Css para la App

function App() {  // Componente principal de la aplicación
  const [tasks, setTasks] = useState([]);  // Estado para almacenar las tareas
//tasks es la variable de estado que guarda la lista de tareas. Empieza como un arreglo vacío [].
//setTasks es la función que usas para actualizar tasks.
  const [newTask, setNewTask] = useState("");
  //newTask guarda el texto que estás escribiendo en el input
  //etNewTask actualiza ese texto. Empieza vacío

  // Función para agregar tareas
  const addTask = (e) => {
    e.preventDefault();
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  // Funcion para Eliminar tarea
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };


// El JSX Renderizado del componente
  return (
    <div className="app">
      <h1>To Do List </h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Escribe una nueva tarea..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;



import { useState } from "react"
import { MdDelete } from "react-icons/md";

import "./App.css"
import { GrUpdate } from "react-icons/gr";

type Task = {
  name: string;
  taskState: boolean;
}

export default function App() {
  // const addInput=useRef<HTMLInputElement|null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [filtered, setFiltered] = useState<"all" | "todo" | "completed">("all")

  const addTask = (name: string) => {
    setTasks([...tasks, { name, taskState: false }])
  }
  const toggleTask = (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].taskState = !newTasks[index].taskState;
    setTasks(newTasks)
  }
  const filteredTasks = tasks.filter((task) => {
    if (filtered === "all") return true;
    if (filtered === "todo") return !task.taskState;
    if (filtered === "completed") return task.taskState;
    return true;
  });
  const deleteTask = (index: number) => {
    const newTasks = [...tasks]
    newTasks.splice(index, 1);     // نحذف العنصر عند رقم index
    setTasks(newTasks);
  }
  const updateTask = (index: number, newName: string) => {
    const newTasks = [...tasks];
    newTasks[index].name = newName;   // نغير اسم المهمة
    setTasks(newTasks);
  };

  // const displayTasks = (tasks: any) => {
  //   console.log("all tasks", tasks)
  //   // console.log(addInput)
  // }
  // const displayFilteredTasks = (completed: boolean) => {
  //   console.log("tasks", completed ? "completed" : "uncompleted")
  // }
  return (
    <><div className="page container pt-3 mt-3">
      <div className="content d-flex flex-column gap-3">
        <form action="" className="d-flex justify-content-between p-1" onSubmit={(e) => {
          e.preventDefault();
          const input = e.currentTarget.elements.namedItem("taskname") as HTMLInputElement;
          if (input.value.trim() !== "") {
            addTask(input.value)
            setTasks([...tasks, { name: input.value, taskState: false }])
            input.value = ""
          }
        }}>
          <input type="text" name="taskname" className="taskname border-0" placeholder="Enter new task here" />
          <button className="create-task px-3 py-2 border-0">create</button>
        </form>
        <ul className="list-unstyled d-flex  justify-content-center ">
          <li><a className={`tab all-link text-decoration-none  ${filtered === "all" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setFiltered("all") }} href="#">all</a></li>
          <li><a className={`tab all-link text-decoration-none  ${filtered === "todo" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setFiltered("todo") }}
            href="#">to do</a></li>
          <li><a className={`tab all-link text-decoration-none  ${filtered === "completed" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setFiltered("completed") }} href="#">completed</a></li>
        </ul>
      </div>
      <div className="tasks-container d-flex flex-column gap-3 justify-content-between mb-3 ">
        {filteredTasks.map((task, index) => (
          <div key={index} className="task-item">
            {task.name}
            <div className="deleteToggleTask">
              <input type="checkbox" className="ckeckBox" size={40} checked={task.taskState} onChange={() => toggleTask(index)} />
              <MdDelete size={40} onClick={() => deleteTask(index)} />
              <GrUpdate size={30} onClick={() => updateTask(index, prompt("enter new task name") || tasks[index].name)}/>
            </div>
          </div>
        ))}
      </div>
    </div >
    </>

  )
}

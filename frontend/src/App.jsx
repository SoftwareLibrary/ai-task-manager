import { useEffect, useState } from "react";
import api from "./api/tasks";
import "./App.css";


function App() {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");


  // загрузка задач
  const loadTasks = async () => {

    const response = await api.get("/tasks");

    setTasks(response.data);

  };


  useEffect(() => {

    loadTasks();

  }, []);



  // создание задачи
  const createTask = async () => {


    if (!title) return;


    await api.post("/tasks", {

      title,
      description

    });


    setTitle("");
    setDescription("");

    loadTasks();

  };



  // изменение статуса
  const changeStatus = async (id, status) => {


    await api.put(`/tasks/${id}`, {

      status

    });


    loadTasks();

  };



  // удаление
  const deleteTask = async(id)=>{


    await api.delete(`/tasks/${id}`);

    loadTasks();


  };



  return (

    <div className="page">


      <div className="container">


        <h1>
          AI Task Manager
        </h1>


        <p className="subtitle">
          Управление задачами
        </p>



        <div className="form">


          <input

          placeholder="Название задачи"

          value={title}

          onChange={
            e=>setTitle(e.target.value)
          }

          />



          <input

          placeholder="Описание"

          value={description}

          onChange={
            e=>setDescription(e.target.value)
          }

          />


          <button onClick={createTask}>

            Добавить задачу

          </button>



        </div>





        <table>


          <thead>

            <tr>

              <th>ID</th>

              <th>Название</th>

              <th>Описание</th>

              <th>Статус</th>

              <th>Действие</th>

            </tr>


          </thead>



          <tbody>


          {
            tasks.map(task=>(


              <tr key={task.id}>


                <td>
                  {task.id}
                </td>


                <td>
                  {task.title}
                </td>


                <td>
                  {task.description}
                </td>


                <td>


                  <select


                  value={task.status}


                  onChange={
                    e=>
                    changeStatus(
                      task.id,
                      e.target.value
                    )
                  }


                  >


                    <option value="new">
                      new
                    </option>


                    <option value="in_progress">
                      in progress
                    </option>


                    <option value="done">
                      done
                    </option>


                  </select>


                </td>



                <td>


                  <button

                  className="delete"

                  onClick={
                    ()=>deleteTask(task.id)
                  }

                  >

                    Удалить

                  </button>


                </td>


              </tr>


            ))

          }


          </tbody>



        </table>



      </div>



    </div>


  );


}


export default App;
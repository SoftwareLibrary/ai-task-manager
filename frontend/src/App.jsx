import { useEffect, useState } from "react";
import api from "./api/tasks";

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


    await api.post("/tasks", {

      title,
      description

    });


    setTitle("");
    setDescription("");

    loadTasks();

  };



  // изменение статуса

  const updateStatus = async (id,status)=>{


    await api.put(`/tasks/${id}`,{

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

<div style={{padding:40}}>


<h1>
AI Task Manager
</h1>



<h2>
Создать задачу
</h2>



<input

placeholder="Название"

value={title}

onChange={
e=>setTitle(e.target.value)
}

/>



<br/><br/>



<textarea

placeholder="Описание"

value={description}

onChange={
e=>setDescription(e.target.value)
}

/>



<br/><br/>



<button onClick={createTask}>

Добавить

</button>




<hr/>





<table border="1" cellPadding="10">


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
updateStatus(
task.id,
e.target.value
)
}

>


<option value="new">
new
</option>


<option value="in_progress">
in_progress
</option>


<option value="done">
done
</option>


</select>


</td>




<td>


<button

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

);


}


export default App;
/* eslint-disable react/prop-types */
import { ChevronRightIcon, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  const navigate = useNavigate();

  const onTaskDetailClick = (task) => {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/task?${query.toString()}`);
  };

  return (
    <ul className='space-y-4 p-6 bg-slate-200 rounded-md shadow'>
      {tasks.map((task, i) => (
        <li key={i} className='flex gap-2'>
          <button
            className={`${task.isCompleted ? "bg-green-700 line-through" : "bg-slate-400"} text-left w-full text-white p-2 rounded-md`}
            onClick={() => onTaskClick(task.id)}
          >
            {task.title}
          </button>
          <Button
            isCompleted={task.isCompleted}
            onClick={() => onTaskDetailClick(task)}
          >
            <ChevronRightIcon />
          </Button>
          <Button
            isCompleted={task.isCompleted}
            onClick={() => onDeleteTaskClick(task.id)}
          >
            <Trash2 />
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;

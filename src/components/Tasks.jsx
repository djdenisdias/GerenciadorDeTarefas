/* eslint-disable react/prop-types */
import {
  CheckIcon,
  ChevronRightIcon,
  Circle,
  Frown,
  Trash2,
} from "lucide-react";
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
      {tasks.length <= 0 ? (
        <p className='font-bold flex gap-2'>
          Você ainda não possui tarefas... <Frown />
        </p>
      ) : (
        tasks.map((task, i) => (
          <li key={i} className='flex gap-2'>
            <button
              className={`${task.isCompleted ? "bg-green-700" : "bg-slate-400"} text-left w-full text-white p-2 rounded-md flex gap-2 items-center`}
              onClick={() => onTaskClick(task.id)}
            >
              {task.isCompleted ? (
                <CheckIcon size={16} />
              ) : (
                <Circle size={16} />
              )}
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
        ))
      )}
    </ul>
  );
}

export default Tasks;

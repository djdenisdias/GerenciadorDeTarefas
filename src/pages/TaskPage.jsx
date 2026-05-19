import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";
import Stage from "../components/Stage";

function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <Stage>
      <div className='w-[500px] space-y-4'>
        <div className='flex justify-center relative'>
          <button
            className={"bg-slate-400 p-2 rounded-md text-white absolute left-0"}
            onClick={() => navigate(-1)}
          >
            <ChevronLeftIcon />
          </button>
          <Title>Detalhes da Tarefas</Title>
        </div>
        <div className='bg-slate-200 p-4 rounded-md'>
          <h2 className='text-xl text-slate-600 font-bold'>{title}</h2>
          <p className='text-slate-600'>{description}</p>
        </div>
      </div>
    </Stage>
  );
}

export default TaskPage;

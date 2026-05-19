import { useState } from "react";
import Input from "./Input";

/* eslint-disable react/prop-types */
function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className='space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col'>
      <Input
        placeholder='Título da tarefa'
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        placeholder='Descrição da tarefa'
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        className='bg-slate-500 p-2 rounded-md text-white disabled:bg-slate-300'
        onClick={() => {
          onAddTaskSubmit(title, description);
          setTitle("");
          setDescription("");
        }}
        disabled={title.trim() === "" || description.trim() === ""}
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;

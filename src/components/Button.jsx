/* eslint-disable react/prop-types */
function Button({ children, isCompleted, ...rest }) {
  return (
    <button
      className={[
        `${isCompleted ? "bg-green-700 line-through" : "bg-slate-400"} text-left text-white p-2 rounded-md`,
      ]}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;

/* eslint-disable react/prop-types */
function Input({ ...rest }) {
  return (
    <input
      type='text'
      className='border border-slate-300 outline-slate-400 px-4 py-2 rounded-md'
      {...rest}
    />
  );
}

export default Input;

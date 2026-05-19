/* eslint-disable react/prop-types */
function Stage({ children }) {
  return (
    <div className='w-screen h-screen bg-slate-500 flex justify-center p-6'>
      {children}
    </div>
  );
}

export default Stage;

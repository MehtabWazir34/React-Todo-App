import React, { useEffect, useState } from 'react';

function App() {
  const [inpVal, setVal] = useState('');
  const [initArray, setArray] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todoData')) || [];
    setArray(savedTodos);
    setIsLoaded(true);
  }, []);

  // Save to localStorage after load
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todoData', JSON.stringify(initArray));
    }
  }, [initArray, isLoaded]);

  const addTask = () => {
    if (inpVal.trim() !== '') {
      const newTask = { id: Date.now(), text: inpVal, done: false };
      setArray([...initArray, newTask]);
      setVal('');
    }
  };

  const removeIt = (id) => {
    setArray(initArray.filter((task) => task.id !== id));
  };

  const editIt = (id) => {
    const editItem = initArray.find((task) => task.id === id);
    if (editItem) {
      setVal(editItem.text);
      setArray(initArray.filter((task) => task.id !== id));
    }
  };

  const toggleDone = (id) => {
    setArray(
      initArray.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  return (
    <main className="min-h-[90vh] bg-gradient-to-br from-gray-900 to-gray-800 flex items-top justify-center px-4 py-2">
      <div className="w-full max-w-lg shadow-lg rounded-2xl p-2 ">
        {/* Header */}
        <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
          <i className="fa-solid fa-list-check text-blue-500"></i>
          My Tasks
        </h1>

        {/* Input Row */}
        <div className="flex items-center bg-gray-800 rounded-lg overflow-hidden shadow-md">
          <input
            type="text"
            placeholder="Add a new task..."
            value={inpVal}
            onChange={(e) => setVal(e.target.value)}
            className="flex-1 p-2 bg-transparent text-white outline-none placeholder-gray-400"
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 text-[18px] font-semibold transition-colors"
            onClick={addTask}
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="mt-6 space-y-3">
          {initArray.length === 0 ? (
            <p className="text-gray-400 text-center py-6">
              No tasks yet — add one above!
            </p>
          ) : (
            initArray.map((task) => (
              <li
                key={task.id}
                className="flex justify-between items-center bg-gray-800 rounded-lg px-1 hover:bg-gray-600 transition"
              >
                {/* Task Text */}
                <span
                  onClick={() => toggleDone(task.id)}
                  className={`flex-1 cursor-pointer ${
                    task.done
                      ? 'line-through text-gray-500'
                      : 'text-white'
                  }`}
                >
                  {task.text}
                </span>

        
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 hover:text-black transition"
                    onClick={() => editIt(task.id)}
                    title="Edit task"
                  >
                    <i className="fa-solid fa-pen"></i>
                  </button>
                  <button
                    className="p-2  hover:text-black transition"
                    onClick={() => removeIt(task.id)}
                    title="Remove task"
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </main>
  );
}

export default App;

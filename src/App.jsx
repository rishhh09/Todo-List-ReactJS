import React, { useState, useReducer, useEffect } from 'react';
import './index.css'; 

const INITIAL_TASKS = [
  { id: 1, title: "Setup React Environment", status: "todo" },
  { id: 2, title: "Learn useState", status: "doing" },
  { id: 3, title: "Read React Docs", status: "done" },
];

function taskReducer(tasks, action) {
  switch (action.type) {
    case 'ADDED': {
      return [...tasks, { id: Date.now(), title: action.text, status: 'todo' }];
    }
    case 'DELETED': {
      return tasks.filter(t => t.id !== action.id);
    }
    case 'MOVED': {
      return tasks.map(task => {
        if (task.id === action.id) {
          return { ...task, status: action.newStatus };
        }
        return task;
      });
    }
    default:
      throw new Error("Unknown Action: " + action.type);
  }
}

const initTask = (initialValue) => {
  const savedTasks = localStorage.getItem("kanban-tasks");
  return savedTasks ? JSON.parse(savedTasks) : initialValue;
};

// COMPONENT
function App() {
  const [tasks, dispatch] = useReducer(taskReducer, INITIAL_TASKS, initTask);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    dispatch({ type: 'ADDED', text: newTaskTitle });
    setNewTaskTitle("");
  };

  const handleDeleteTask = (taskId) => {
    dispatch({ type: 'DELETED', id: taskId });
  };

  const handleMoveTask = (taskId, newStatus) => {
    dispatch({ type: 'MOVED', id: taskId, newStatus: newStatus });
  };

  const getTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);
  };

  return (
    <div 
      className="min-h-screen p-8 bg-cover bg-center bg-fixed font-sans"
      style={{ 
        backgroundImage: 'url("https://images.unsplash.com/photo-1498805983167-a523043d7637?q=80&w=2088&auto=format&fit=crop")',
      }}
    >
      {/* Dark Overlay to make text readable */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none fixed"></div>

      {/* Content Container (Relative to sit on top of overlay) */}
      <div className="relative max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg tracking-tight mb-2">
            Arctic Kanban
          </h1>
          <p className="text-blue-100 text-lg font-medium shadow-black drop-shadow-md">
            Focus like a blizzard. Flow like a glacier.
          </p>
        </div>

        {/* INPUT FORM */}
        <div className="max-w-xl mx-auto mb-12">
          <form 
            onSubmit={handleAddTask} 
            className="flex gap-3 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-2xl transition-transform focus-within:scale-105"
          >
            <input
              type="text"
              placeholder="What is your next mission?"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="flex-1 px-6 py-3 bg-transparent outline-none text-gray-700 placeholder-gray-500 text-lg font-medium"
            />
            <button 
              type='submit' 
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-blue-500/50 hover:scale-105 transition-all active:scale-95 uppercase tracking-wider text-sm"
            >
              Add Task
            </button>
          </form>
        </div>

        {/* BOARD COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

          {/* COLUMN 1: TODO */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-4">
              <div className="w-4 h-4 rounded-full bg-blue-500 animate-pulse"></div>
              <h2 className="text-2xl font-bold text-gray-800">To Do</h2>
              <span className="ml-auto bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
                {getTasksByStatus('todo').length}
              </span>
            </div>
            
            <div className="space-y-4">
              {getTasksByStatus('todo').map((task) => (
                <div key={task.id} className="group bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all border-l-4 border-blue-500 flex flex-col gap-3">
                  <span className="text-gray-700 font-medium text-lg">{task.title}</span>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                    <button 
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors text-sm font-semibold"
                    >
                      Delete
                    </button>
                    <button 
                      onClick={() => handleMoveTask(task.id, 'doing')}
                      className="text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-lg text-sm font-bold transition-colors"
                    >
                      Start →
                    </button>
                  </div>
                </div>
              ))}
              {getTasksByStatus('todo').length === 0 && (
                <p className="text-center text-gray-400 italic py-4">No tasks yet. Break the ice!</p>
              )}
            </div>
          </div>

          {/* COLUMN 2: DOING */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-4">
              <div className="w-4 h-4 rounded-full bg-yellow-500 animate-pulse"></div>
              <h2 className="text-2xl font-bold text-gray-800">In Progress</h2>
              <span className="ml-auto bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full">
                {getTasksByStatus('doing').length}
              </span>
            </div>

            <div className="space-y-4">
              {getTasksByStatus('doing').map((task) => (
                <div key={task.id} className="group bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all border-l-4 border-yellow-500 flex flex-col gap-3">
                  <span className="text-gray-700 font-medium text-lg">{task.title}</span>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                    <button 
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors text-sm font-semibold"
                    >
                      Delete
                    </button>
                    <button 
                      onClick={() => handleMoveTask(task.id, 'done')}
                      className="text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-lg text-sm font-bold transition-colors"
                    >
                      Finish ✓
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN 3: DONE */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
             <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-4">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <h2 className="text-2xl font-bold text-gray-800">Completed</h2>
              <span className="ml-auto bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">
                {getTasksByStatus('done').length}
              </span>
            </div>

            <div className="space-y-4">
              {getTasksByStatus('done').map((task) => (
                <div key={task.id} className="group bg-gray-50 p-4 rounded-xl shadow-inner transition-all border-l-4 border-green-500 opacity-75 hover:opacity-100 flex flex-col gap-3">
                  <span className="text-gray-500 font-medium text-lg line-through">{task.title}</span>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                    <button 
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors text-sm font-semibold ml-auto"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
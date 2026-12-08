
import { useEffect, useState } from 'react';
import './App.css';

const API_URL = const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  // Fetch tasks
  const fetchTodos = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) throw new Error('Failed to load tasks');

      const data = await response.json();
      setTodos(data);
      setError('');
    } catch (err) {
      setError('Could not connect to the server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add task
  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });

      if (!response.ok) throw new Error('Could not add task');

      setTitle('');
      setDescription('');
      await fetchTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  // Start editing
  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
  };

  // Save edited task
  const saveEdit = async (id) => {
    if (!editTitle.trim()) {
      setError('Task title cannot be empty');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: editTitle,
          description: editDescription,
        }),
      });

      if (!response.ok) throw new Error('Could not update task');

      setEditingId(null);
      await fetchTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
    setError('');
  };

  // Complete or undo task
  const toggleTodo = async (todo) => {
    try {
      const response = await fetch(`${API_URL}/${todo.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          is_completed: !todo.is_completed,
        }),
      });

      if (!response.ok) throw new Error('Could not update task');

      await fetchTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete task
  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Could not delete task');

      await fetchTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  const completedCount = todos.filter(todo => todo.is_completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Taskora</h1>
          <p>Plan better. Do more. Stay organised.</p>
        </div>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Your tasks, all in one place.</h2>
          <p>Stay focused and keep making progress.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>{todos.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h3>{completedCount}</h3>
            <p>Completed</p>
          </div>
        </section>

        <section className="task-form">
          <h2>Add a New Task</h2>

          <form onSubmit={addTodo}>
            <input
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Add a description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">+ Add Task</button>
          </form>
        </section>

        <section className="task-list">
          <h2>Your Tasks</h2>

          {loading && <p>Loading tasks...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && todos.length === 0 && (
            <p className="empty">No tasks yet. Add your first task above!</p>
          )}

          {todos.map(todo => (
            <div className="task-card" key={todo.id}>
              {editingId === todo.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Task title"
                  />

                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Task description"
                  />

                  <div className="task-actions">
                    <button
                      className="complete-btn"
                      onClick={() => saveEdit(todo.id)}
                    >
                      Save
                    </button>

                    <button
                      className="delete-btn"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="task-details">
                    <h3 className={todo.is_completed ? 'completed' : ''}>
                      {todo.title}
                    </h3>

                    {todo.description && <p>{todo.description}</p>}

                    <span className={todo.is_completed ? 'status done' : 'status pending'}>
                      {todo.is_completed ? 'Completed' : 'Pending'}
                    </span>
                  </div>

                  <div className="task-actions">
                    <button
                      className="edit-btn"
                      onClick={() => startEditing(todo)}
                    >
                      Edit
                    </button>

                    <button
                      className="complete-btn"
                      onClick={() => toggleTodo(todo)}
                    >
                      {todo.is_completed ? 'Undo' : 'Complete'}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTodo(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;

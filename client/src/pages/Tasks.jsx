import { useEffect, useMemo, useState } from 'react';
import {
    Plus,
    Search,
    CheckSquare,
    Trash2,
    CalendarDays,
    X,
    ClipboardList
} from 'lucide-react';

import Sidebar from '../components/Sidebar';
import API from '../services/api';

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({
        title: '',
        description: '',
        projectId: '',
        priority: 'medium',
        status: 'todo',
        dueDate: ''
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            setError('');

            const [taskResponse, projectResponse] = await Promise.all([
                API.get('/tasks'),
                API.get('/projects')
            ]);

            setTasks(taskResponse.data.tasks || []);
            setProjects(projectResponse.data.projects || []);
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load tasks.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleCreate = async (e) => {
        e.preventDefault();

        if (!form.projectId) {
            setError('Please select a project.');
            return;
        }

        try {
            setSaving(true);
            setError('');

            await API.post('/tasks', form);

            setForm({
                title: '',
                description: '',
                projectId: '',
                priority: 'medium',
                status: 'todo',
                dueDate: ''
            });

            setShowForm(false);
            await fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create task.');
        } finally {
            setSaving(false);
        }
    };

    const updateStatus = async (taskId, status) => {
        try {
            await API.put(`/tasks/${taskId}`, { status });
            await fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update task.');
        }
    };

    const deleteTask = async (taskId) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await API.delete(`/tasks/${taskId}`);
            await fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete task.');
        }
    };

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesSearch =
                task.title.toLowerCase().includes(search.toLowerCase());

            const matchesFilter =
                filter === 'all' || task.status === filter;

            return matchesSearch && matchesFilter;
        });
    }, [tasks, search, filter]);

    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <header className="page-header tasks-page-header">
                    <div>
                        <h1>My Tasks</h1>
                        <p>Organize your work and keep track of deadlines.</p>
                    </div>

                    <button
                        className="primary-button"
                        onClick={() => setShowForm(!showForm)}
                    >
                        <Plus size={18} />
                        New Task
                    </button>
                </header>

                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={() => setError('')}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                {showForm && (
                    <section className="dashboard-panel task-form-panel">
                        <div className="panel-header">
                            <h3>Create a task</h3>
                            <button onClick={() => setShowForm(false)}>
                                <X size={19} />
                            </button>
                        </div>

                        <form onSubmit={handleCreate} className="task-form">
                            <label>
                                Task title *
                                <input
                                    name="title"
                                    value={form.title}
                                    onChange={handleChange}
                                    placeholder="Enter task title"
                                    maxLength="150"
                                    required
                                />
                            </label>

                            <label>
                                Description
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Describe the task"
                                    rows="3"
                                />
                            </label>

                            <label>
                                Project *
                                <select
                                    name="projectId"
                                    value={form.projectId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a project</option>
                                    {projects.map((project) => (
                                        <option key={project._id} value={project._id}>
                                            {project.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <div className="task-form-row">
                                <label>
                                    Priority
                                    <select
                                        name="priority"
                                        value={form.priority}
                                        onChange={handleChange}
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </label>

                                <label>
                                    Status
                                    <select
                                        name="status"
                                        value={form.status}
                                        onChange={handleChange}
                                    >
                                        <option value="todo">To do</option>
                                        <option value="in-progress">In progress</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </label>

                                <label>
                                    Due date
                                    <input
                                        type="date"
                                        name="dueDate"
                                        value={form.dueDate}
                                        onChange={handleChange}
                                    />
                                </label>
                            </div>

                            <button
                                className="primary-button"
                                type="submit"
                                disabled={saving}
                            >
                                {saving ? 'Creating...' : 'Create Task'}
                            </button>
                        </form>
                    </section>
                )}

                <section className="task-toolbar">
                    <div className="search-box">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="all">All tasks</option>
                        <option value="todo">To do</option>
                        <option value="in-progress">In progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </section>

                {loading ? (
                    <p>Loading tasks...</p>
                ) : filteredTasks.length === 0 ? (
                    <div className="dashboard-panel task-empty">
                        <ClipboardList size={40} />
                        <h3>No tasks found</h3>
                        <p>Create a task or change your search filter.</p>
                    </div>
                ) : (
                    <section className="task-list">
                        {filteredTasks.map((task) => (
                            <article className="task-card" key={task._id}>
                                <div className="task-card-main">
                                    <CheckSquare size={21} />

                                    <div>
                                        <h3>{task.title}</h3>
                                        <p>{task.description || 'No description provided.'}</p>

                                        <span className="task-project">
                                            {task.project?.name || 'Project'}
                                        </span>
                                    </div>
                                </div>

                                <div className="task-card-actions">
                                    <span className={`priority-badge ${task.priority}`}>
                                        {task.priority}
                                    </span>

                                    <select
                                        value={task.status}
                                        onChange={(e) =>
                                            updateStatus(task._id, e.target.value)
                                        }
                                    >
                                        <option value="todo">To do</option>
                                        <option value="in-progress">In progress</option>
                                        <option value="completed">Completed</option>
                                    </select>

                                    {task.dueDate && (
                                        <span className="task-date">
                                            <CalendarDays size={15} />
                                            {new Date(task.dueDate).toLocaleDateString('en-IN')}
                                        </span>
                                    )}

                                    <button
                                        className="icon-button delete-button"
                                        onClick={() => deleteTask(task._id)}
                                        title="Delete task"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </article>
                        ))}
                    </section>
                )}
            </main>
        </div>
    );
}

export default Tasks;
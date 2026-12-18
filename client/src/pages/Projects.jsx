import { useEffect, useState } from 'react';
import {
    Plus, Search, FolderKanban, Pencil, Trash2, X, CalendarDays
} from 'lucide-react';

import Sidebar from '../components/Sidebar';
import API from '../services/api';

const initialForm = {
    name: '',
    description: '',
    status: 'planning',
    priority: 'medium',
    startDate: new Date().toISOString().split('T')[0],
    dueDate: ''
};

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(initialForm);
    const [saving, setSaving] = useState(false);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const response = await API.get('/projects');
            setProjects(response.data.projects || []);
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load projects.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const openCreateForm = () => {
        setEditingId(null);
        setForm(initialForm);
        setShowForm(true);
        setError('');
    };

    const openEditForm = (project) => {
        setEditingId(project._id);
        setForm({
            name: project.name || '',
            description: project.description || '',
            status: project.status || 'planning',
            priority: project.priority || 'medium',
            startDate: project.startDate
                ? new Date(project.startDate).toISOString().split('T')[0]
                : '',
            dueDate: project.dueDate
                ? new Date(project.dueDate).toISOString().split('T')[0]
                : ''
        });
        setShowForm(true);
        setError('');
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.name.trim() || !form.dueDate) {
            setError('Project name and due date are required.');
            return;
        }

        if (form.startDate && form.dueDate < form.startDate) {
            setError('Due date cannot be earlier than start date.');
            return;
        }

        try {
            setSaving(true);

            if (editingId) {
                await API.put(`/projects/${editingId}`, form);
            } else {
                await API.post('/projects', form);
            }

            setShowForm(false);
            setEditingId(null);
            setForm(initialForm);
            await fetchProjects();
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to save project.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this project?'
        );

        if (!confirmed) return;

        try {
            await API.delete(`/projects/${id}`);
            await fetchProjects();
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to delete project.');
        }
    };

    const filteredProjects = projects.filter(project =>
        project.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <h1>My Projects</h1>
                        <p>Manage and track all your projects here.</p>
                    </div>

                    <button className="primary-button" onClick={openCreateForm}>
                        <Plus size={18} /> New Project
                    </button>
                </header>

                <div className="projects-toolbar">
                    <div className="project-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <span>{projects.length} projects</span>
                </div>

                {error && !showForm && (
                    <div className="project-error">{error}</div>
                )}

                {loading ? (
                    <p>Loading projects...</p>
                ) : filteredProjects.length === 0 ? (
                    <div className="projects-empty">
                        <FolderKanban size={42} />
                        <h3>No projects found</h3>
                        <p>
                            {search
                                ? 'Try another search term.'
                                : 'Create your first project to get started.'}
                        </p>

                        {!search && (
                            <button
                                className="primary-button"
                                onClick={openCreateForm}
                            >
                                <Plus size={17} /> Create Project
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="projects-list">
                        {filteredProjects.map(project => (
                            <article className="project-card" key={project._id}>
                                <div className="project-card-header">
                                    <div className="project-card-icon">
                                        <FolderKanban size={23} />
                                    </div>

                                    <div className="project-actions">
                                        <button
                                            title="Edit project"
                                            onClick={() => openEditForm(project)}
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        <button
                                            title="Delete project"
                                            onClick={() => handleDelete(project._id)}
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </div>

                                <h3>{project.name}</h3>
                                <p className="project-description">
                                    {project.description || 'No description provided.'}
                                </p>

                                <div className="project-tags">
                                    <span className={`status-tag ${project.status}`}>
                                        {project.status}
                                    </span>

                                    <span className={`priority-tag ${project.priority}`}>
                                        {project.priority} priority
                                    </span>
                                </div>

                                <div className="project-date">
                                    <CalendarDays size={16} />
                                    Due: {project.dueDate
                                        ? new Date(project.dueDate).toLocaleDateString('en-IN')
                                        : 'Not set'}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>

            {showForm && (
                <div className="modal-overlay">
                    <div className="project-modal">
                        <div className="modal-header">
                            <div>
                                <h2>{editingId ? 'Edit Project' : 'Create Project'}</h2>
                                <p>Enter the project details below.</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                            >
                                <X size={21} />
                            </button>
                        </div>

                        {error && (
                            <div className="project-error">{error}</div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <label>Project Name *</label>
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter project name"
                                maxLength={100}
                                required
                            />

                            <label>Description</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe your project"
                                maxLength={1000}
                                rows={3}
                            />

                            <div className="form-row">
                                <div>
                                    <label>Status</label>
                                    <select
                                        name="status"
                                        value={form.status}
                                        onChange={handleChange}
                                    >
                                        <option value="planning">Planning</option>
                                        <option value="active">Active</option>
                                        <option value="completed">Completed</option>
                                        <option value="on-hold">On Hold</option>
                                    </select>
                                </div>

                                <div>
                                    <label>Priority</label>
                                    <select
                                        name="priority"
                                        value={form.priority}
                                        onChange={handleChange}
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div>
                                    <label>Start Date</label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        value={form.startDate}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <label>Due Date *</label>
                                    <input
                                        type="date"
                                        name="dueDate"
                                        value={form.dueDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={saving}
                                >
                                    {saving
                                        ? 'Saving...'
                                        : editingId
                                            ? 'Save Changes'
                                            : 'Create Project'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FolderKanban,
    CheckSquare,
    Clock,
    TrendingUp,
    Plus,
    ArrowUpRight,
    CalendarDays,
    RefreshCw
} from 'lucide-react';

import Sidebar from '../components/Sidebar';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError('');

            const [projectResponse, taskResponse] = await Promise.all([
                API.get('/projects'),
                API.get('/tasks')
            ]);

            setProjects(projectResponse.data.projects || []);
            setTasks(taskResponse.data.tasks || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load dashboard data.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const completedTasks = tasks.filter(
        task => task.status === 'completed'
    ).length;

    const pendingTasks = tasks.filter(
        task => task.status !== 'completed'
    ).length;

    const activeProjects = projects.filter(
        project => project.status === 'active'
    ).length;

    const recentProjects = projects.slice(0, 4);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingTasks = tasks
        .filter(task => {
            if (task.status === 'completed' || !task.dueDate) {
                return false;
            }

            const dueDate = new Date(task.dueDate);
            dueDate.setHours(0, 0, 0, 0);

            return dueDate >= today;
        })
        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
        .slice(0, 4);

    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">

                <header className="topbar">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Here's what's happening with your projects today.</p>
                    </div>

                    <div className="topbar-date">
                        <CalendarDays size={18} />
                        {new Date().toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        })}
                    </div>
                </header>

                <section className="welcome-banner">
                    <div>
                        <span className="welcome-tag">WORKSPACE OVERVIEW</span>
                        <h2>
                            Welcome back{user?.fullName
                                ? `, ${user.fullName.split(' ')[0]}`
                                : ''}!
                        </h2>
                        <p>Stay organized, track progress and get things done.</p>
                    </div>

                    <div className="welcome-icon">
                        <TrendingUp size={55} />
                    </div>
                </section>

                {error && (
                    <div className="project-error">
                        {error}
                        <button onClick={fetchDashboardData}>
                            <RefreshCw size={15} /> Retry
                        </button>
                    </div>
                )}

                <section className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon purple">
                            <FolderKanban size={22} />
                        </div>
                        <p>Total Projects</p>
                        <h2>{loading ? '...' : projects.length}</h2>
                        <span>Projects in your workspace</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <CheckSquare size={22} />
                        </div>
                        <p>Completed Tasks</p>
                        <h2>{loading ? '...' : completedTasks}</h2>
                        <span>Tasks successfully completed</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <Clock size={22} />
                        </div>
                        <p>Pending Tasks</p>
                        <h2>{loading ? '...' : pendingTasks}</h2>
                        <span>Tasks waiting for completion</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">
                            <TrendingUp size={22} />
                        </div>
                        <p>Active Projects</p>
                        <h2>{loading ? '...' : activeProjects}</h2>
                        <span>Projects currently in progress</span>
                    </div>

                </section>

                <section className="dashboard-grid">

                    <div className="dashboard-panel">
                        <div className="panel-header">
                            <div>
                                <h3>Recent Projects</h3>
                                <p>Track your latest projects</p>
                            </div>

                            <button
                                className="text-button"
                                onClick={() => navigate('/projects')}
                            >
                                View all <ArrowUpRight size={16} />
                            </button>
                        </div>

                        {loading ? (
                            <p>Loading projects...</p>
                        ) : recentProjects.length === 0 ? (
                            <div className="empty-state">
                                <FolderKanban size={38} />
                                <h4>No projects yet</h4>
                                <p>Create your first project to get started.</p>
                                <button
                                    className="primary-button"
                                    onClick={() => navigate('/projects')}
                                >
                                    <Plus size={17} /> Create Project
                                </button>
                            </div>
                        ) : (
                            <div className="dashboard-items">
                                {recentProjects.map(project => (
                                    <div className="dashboard-item" key={project._id}>
                                        <div>
                                            <strong>{project.name}</strong>
                                            <span>{project.status}</span>
                                        </div>
                                        <ArrowUpRight size={16} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="dashboard-panel">
                        <div className="panel-header">
                            <div>
                                <h3>Upcoming Tasks</h3>
                                <p>Keep an eye on your deadlines</p>
                            </div>

                            <button
                                className="text-button"
                                onClick={() => navigate('/tasks')}
                            >
                                View all <ArrowUpRight size={16} />
                            </button>
                        </div>

                        {loading ? (
                            <p>Loading tasks...</p>
                        ) : upcomingTasks.length === 0 ? (
                            <div className="empty-state">
                                <CheckSquare size={38} />
                                <h4>No upcoming tasks</h4>
                                <p>Your upcoming tasks will appear here.</p>
                                <button
                                    className="primary-button"
                                    onClick={() => navigate('/tasks')}
                                >
                                    <Plus size={17} /> Create Task
                                </button>
                            </div>
                        ) : (
                            <div className="dashboard-items">
                                {upcomingTasks.map(task => (
                                    <div className="dashboard-item" key={task._id}>
                                        <div>
                                            <strong>{task.title}</strong>
                                            <span>
                                                Due: {new Date(task.dueDate)
                                                    .toLocaleDateString('en-IN')}
                                            </span>
                                        </div>

                                        <span className={`priority-badge ${task.priority}`}>
                                            {task.priority}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </section>

                <div className="dashboard-refresh">
                    <button
                        className="secondary-button"
                        onClick={fetchDashboardData}
                        disabled={loading}
                    >
                        <RefreshCw size={16} />
                        Refresh dashboard
                    </button>
                </div>

            </main>
        </div>
    );
};

export default Dashboard;

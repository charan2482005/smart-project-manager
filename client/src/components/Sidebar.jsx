import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    FolderKanban,
    CheckSquare,
    LogOut,
    Briefcase,
    User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <div className="sidebar-logo">
                    <Briefcase size={23} />
                </div>
                <span>ProjectFlow</span>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">WORKSPACE</p>

                <NavLink to="/dashboard" className="sidebar-link">
                    <LayoutDashboard size={19} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/projects" className="sidebar-link">
                    <FolderKanban size={19} />
                    <span>Projects</span>
                </NavLink>

                <NavLink to="/tasks" className="sidebar-link">
                    <CheckSquare size={19} />
                    <span>My Tasks</span>
                </NavLink>
            </div>

            <div className="sidebar-bottom">
                <div className="sidebar-user">
                    <div className="user-avatar">
                        {user?.fullName?.charAt(0).toUpperCase() || 'U'}
                    </div>

                    <div className="user-info">
                        <strong>{user?.fullName}</strong>
                        <span>{user?.email}</span>
                    </div>
                </div>

                <button className="logout-button" onClick={handleLogout}>
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>

        </aside>
    );
};

export default Sidebar;
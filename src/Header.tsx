import { NavLink, useLocation, useNavigate } from "react-router";
import { clearAuthToken } from "./api";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  role: string | null;
}

export default function Header({ searchQuery, onSearchChange, role }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  const handleLogout = () => {
    clearAuthToken();
    navigate("/auth");
  };
  const canViewTasks = role === "admin" || role === "manager";

  return (
    <header className="app-header">
      <div className="header-top">
        <h1 className="app-title">საქმეების სია</h1>
        <nav className="header-nav">
          {canViewTasks && (
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              დავალებები
            </NavLink>
          )}
          {role === "admin" && (
            <NavLink
              to="/profile"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              პროფილი
            </NavLink>
          )}
          {role ? (
            <button
              type="button"
              className="nav-link logout-button"
              onClick={handleLogout}
            >
              გასვლა
            </button>
          ) : (
            <NavLink
              to="/auth"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              შესვლა
            </NavLink>
          )}
        </nav>
      </div>

      {isHomePage && (
        <div className="search-bar-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-bar"
            placeholder="მოძებნე დავალება..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      )}
    </header>
  );
}


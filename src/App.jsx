import './App.css'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  Plus
} from 'lucide-react'

function App() {
  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">ApplyFlow<span>.</span></h2>

        <p className="menu-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <a className="nav-item active">
            <LayoutDashboard size={18} />
            Dashboard
          </a>

          <a className="nav-item">
            <BriefcaseBusiness size={18} />
            Applications
          </a>

          <a className="nav-item">
            <ChartNoAxesCombined size={18} />
            Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item">
            <Settings size={18} />
            Settings
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Top Navbar */}
        <header className="topbar">
          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search anything..." />
          </div>

          <div className="topbar-right">
            <button className="icon-button">
              <Bell size={18} />
            </button>

            <div className="profile">
              <div className="avatar">A</div>
              <span>Anurag</span>
            </div>
          </div>
        </header>

        {/* Dashboard */}
        <section className="dashboard-content">
          <div className="welcome-section">
            <div>
              <p className="subtitle">OVERVIEW</p>
              <h1>Dashboard</h1>
              <p className="welcome-text">
                Track your job search and stay on top of your goals.
              </p>
            </div>

            <button className="primary-button">
              <Plus size={18} />
              Add Application
            </button>
          </div>

          {/* Statistics */}
          <div className="stats-grid">
            <div className="stat-card">
              <p>Total Applications</p>
              <h2>24</h2>
              <span>Jobs applied so far</span>
            </div>

            <div className="stat-card">
              <p>Interviews</p>
              <h2>5</h2>
              <span>Interview opportunities</span>
            </div>

            <div className="stat-card">
              <p>Offers</p>
              <h2>1</h2>
              <span>Offers received</span>
            </div>

            <div className="stat-card">
              <p>Response Rate</p>
              <h2>25%</h2>
              <span>Employer responses</span>
            </div>
          </div>

          {/* Activity section */}
          <div className="activity-card">
            <h3>Recent Activity</h3>
            <p>Your application activity will appear here.</p>
          </div>

        </section>
      </main>
    </div>
  )
}

export default App
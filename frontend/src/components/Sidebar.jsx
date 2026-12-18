
import { NavLink } from 'react-router-dom';

function Sidebar() {
  const navigationItems = [
    { name: 'Dashboard', path: '/', icon: '▦' },
    { name: 'Releases', path: '/releases', icon: '◫' },
    { name: 'Register Release', path: '/register', icon: '+' },
  ];

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-slate-900 px-5 py-7 text-white">
      <div className="mb-12">
        <h1 className="text-2xl font-bold tracking-wide">
          Release<span className="text-blue-400">Guard</span>
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          Deployment Verification
        </p>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-700 pt-5">
        <p className="text-xs text-slate-400">ReleaseGuard v1.0</p>
        <p className="mt-1 text-xs text-slate-500">
          Release Health Tracker
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;

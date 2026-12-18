
import { useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();

  const pageTitles = {
    '/': 'Dashboard',
    '/releases': 'Releases',
    '/register': 'Register Release',
  };

  const title = pageTitles[location.pathname] || 'Release Details';

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Welcome to ReleaseGuard
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-slate-700">
            Administrator
          </p>
          <p className="text-xs text-slate-500">
            Release Monitoring
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
          RG
        </div>
      </div>
    </header>
  );
}

export default Header;

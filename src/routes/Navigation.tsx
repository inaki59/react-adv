import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Navigate
} from 'react-router-dom';
import { Suspense } from 'react';
import logo from '../logo.svg';
import { routes } from './routes';
// import { LazyPage1,LazyPage2,LazyPage3 } from '../01-lazyload/pages';

export const Navigation = () => {
  return (
    <Suspense fallback={<span>loading...</span>}>
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            {routes.map((route) => (
              <li key={route.to}>
              <NavLink 
                key={route.to}
                to={route.to} 
                className={({ isActive }) => isActive ? 'nav-active' : ''}
                end
              >
                {route.name}
              </NavLink>
            </li>
))}

          </ul>
        </nav>

        <Routes>
           {routes.map((route) => (

    <Route  key={route.to} path={route.path} element={<route.Component/>} />
  ))}
        </Routes>
      </div>
    </Router>
    </Suspense>
  );
}
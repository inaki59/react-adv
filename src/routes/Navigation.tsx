import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Navigate
} from 'react-router-dom';

import logo from '../logo.svg';
import { LazyPage1,LazyPage2,LazyPage3 } from '../01-lazyload/pages';


export const Navigation = () => {
  return (
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            <li>
              <NavLink 
                to="/Lazy1" 
                className={({ isActive }) => isActive ? 'nav-active' : ''}
                end
              >
                LazyPage1
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/Lazy2" 
                className={({ isActive }) => isActive ? 'nav-active' : ''}
                end
              >
                lazy 2
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/Lazy3" 
                className={({ isActive }) => isActive ? 'nav-active' : ''}
                end
              >
                lazy 3
              </NavLink>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="Lazy1" element={<LazyPage1/>} />
          <Route path="Lazy2" element={<LazyPage2/>} />
          <Route path="Lazy3" element={<LazyPage3/>} />
          <Route path='/*'  element={<Navigate to ="/Lazy1" replace/>}/>
        </Routes>
      </div>
    </Router>
  );
}
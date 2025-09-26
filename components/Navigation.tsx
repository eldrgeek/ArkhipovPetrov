
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  const linkClasses = "px-4 py-2 rounded-md transition-colors duration-300";
  const activeLinkClasses = "bg-accent text-navy";
  const inactiveLinkClasses = "hover:bg-lightest-navy hover:text-accent";

  return (
    <header className="bg-light-navy shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-lightest-slate">
          Unsung Heroes
        </h1>
        <ul className="flex space-x-2 md:space-x-4 font-medium">
          <li>
            <NavLink
              to="/petrov"
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`
              }
            >
              Stanislav Petrov
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/arkhipov"
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`
              }
            >
              Vasili Arkhipov
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navigation;

import React from 'react';
import { Link } from 'react-router-dom';

import '../Styles/nav.css';

const Nav = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/animals">Animals</Link>
      <Link to="/employees">Employees</Link>
    </nav>
  );
};

export default Nav;
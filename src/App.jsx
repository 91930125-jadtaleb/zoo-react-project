import './App.css';
import Nav from './Components/Nav';
import Home from './Pages/Home';
import Animals from './Pages/Animals';
import Employees from './Pages/Employees';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Router>
        <Nav />

        <Routes>
          <Route path="/" Component={Home} />
          <Route path="/animals" Component={Animals} />
          <Route path="/employees" Component={Employees} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
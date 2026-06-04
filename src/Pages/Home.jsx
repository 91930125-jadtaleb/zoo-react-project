import '../Styles/Home.css';
import zoo from '../Pictures/zoo.jpg';
import { Link } from 'react-router-dom';

const Home = () => {
  const showInfo = () => {
    alert("Name: Jad Taleb ID: 91930125");
  };

  return (
    <div>
        <h1>Welcome to Happy Zoo 🐾</h1>

      <div className="home">
        <img src={zoo} className="homeImg" alt="Zoo" />

        <div className="homeBtns">
          <Link to="/animals">
            <button>View Animals</button>
          </Link>

          <button className="infoBtn" onClick={showInfo}>
            View Name and ID
          </button>

          <Link to="/employees">
            <button>View Employees</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
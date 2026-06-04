import '../Styles/Employees.css';

import { EmpList } from '../data/EmpList';
import EmployeeItem from '../Components/EmployeeItem';

const Employees = () => {
  return (
    <div>
        <h1>Employees 🧑‍💼</h1>

      <table>
        <tbody>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Position</th>
          </tr>

          {EmpList.map((item, index) => (
            <EmployeeItem
              key={index}
              name={item.name}
              email={item.email}
              phone={item.phone}
              position={item.position}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Employees;
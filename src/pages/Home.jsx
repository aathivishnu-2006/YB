import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";

function Home() {
  const { info } = useContext(UserContext);

  return (
    <div>
      <h2>Personal Information</h2>

      <table className="info-table">
        <tbody>
          <tr>
            <th>Name</th>
            <td>{info.name}</td>
          </tr>
          <tr>
            <th>Age</th>
            <td>{info.age}</td>
          </tr>
          <tr>
            <th>School</th>
            <td>{info.school}</td>
          </tr>
          <tr>
            <th>College</th>
            <td>{info.college}</td>
          </tr>
          <tr>
            <th>Course</th>
            <td>{info.course}</td>
          </tr>
        </tbody>
      </table>

      <Link to="/edit" className="edit-btn">Edit Details</Link>
    </div>
  );
}

export default Home;

import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

function EditForm() {
  const { info, setInfo } = useContext(UserContext);
  const [form, setForm] = useState(info);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setInfo(form);
    navigate("/");
  };

  return (
    <div>
      <h2>Edit Your Details</h2>

      <form className="edit-form" onSubmit={handleSubmit}>
        <label>Name:</label>
        <input name="name" value={form.name} onChange={handleChange} />

        <label>Age:</label>
        <input name="age" value={form.age} onChange={handleChange} />

        <label>School:</label>
        <input name="school" value={form.school} onChange={handleChange} />

        <label>College:</label>
        <input name="college" value={form.college} onChange={handleChange} />

        <label>Course:</label>
        <input name="course" value={form.course} onChange={handleChange} />

        <button type="submit" className="save-btn">Save</button>
      </form>
    </div>
  );
}

export default EditForm;

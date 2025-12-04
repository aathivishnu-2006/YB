import myphoto from "../assests/myphoto.jpg";

function About() {
  return (
    <div>
      <h2>About Me</h2>

      <img src={myphoto} alt="Me" className="photo" />

      <p className="about-text">
        Hi! I am Esakki Athi Vishnu. I am passionate about technology,
        programming, and web development. I enjoy working on new projects,
        solving problems, and continuously improving my skills.
      </p>
    </div>
  );
}

export default About;

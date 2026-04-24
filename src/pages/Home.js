import React from "react";
import profile from "../profile.jpg";

function Home() {
  return (
    <div className="container">
      <img
        src={profile}   // <-- use imported image
        alt="profile"
        className="profile"
      />

      <h1>Kongara Gunavan</h1>

      <h2>About Me</h2>
      <p>
        I am a motivated and passionate Computer Science student with a strong interest in web development, machine learning, and software engineering. I enjoy designing and building user-friendly applications that provide practical solutions to real-world problems. I am constantly exploring new technologies, frameworks, and tools to enhance my development skills. With a strong foundation in programming and problem-solving, I aim to contribute to innovative projects and grow as a professional in the tech industry.
      </p>

      <h2>Research Interests</h2>
      <p>
        Artificial Intelligence, Machine Learning, Web Development, Data Science, and Software Engineering
      </p>

      <h2>Personal Details</h2>
      <p><strong>Name:</strong> Kongara Gunavan</p>
      <p><strong>Phone:</strong> 9392764957</p>
      <p><strong>Email:</strong> kongaragunavan@gmail.com</p>
      <p><strong>College Email:</strong> se23ucse094@mahindrauniversity.edu.in</p>

      <h2>Skills</h2>
      <p>
        C, Java, Python, JavaScript, Machine Learning, SQL
      </p>
    </div>
  );
}

export default Home;
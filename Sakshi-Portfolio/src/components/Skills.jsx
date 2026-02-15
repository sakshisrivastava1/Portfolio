import React from "react";

const Skills = () => {
  return (
    <section className="py-16 px-6 bg-gray-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Technical Skills</h2>

        <div className="grid md:grid-cols-2 gap-8 text-gray-700">
          <div>
            <h3 className="font-semibold">Programming</h3>
            <p>Java, JavaScript (ES6+)</p>
          </div>

          <div>
            <h3 className="font-semibold">Frontend</h3>
            <p>React.js, Tailwind CSS, Redux, Context API</p>
          </div>

          <div>
            <h3 className="font-semibold">Backend</h3>
            <p>Node.js, Express.js, REST APIs, JWT</p>
          </div>

          <div>
            <h3 className="font-semibold">Database & Tools</h3>
            <p>MongoDB, MongoDB Atlas, Socket.IO, Cloudinary, Git, Render</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

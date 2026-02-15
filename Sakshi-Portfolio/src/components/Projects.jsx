import React from "react";

const Projects = () => {
  return (
    <section id="projects" className="py-16 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>

        <div className="space-y-10">

          {/* Vybe */}
          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-2xl font-semibold">Vybe – Real-Time Social Platform</h3>
            <p className="mt-3 text-gray-600">
              Real-time communication platform with JWT authentication,
              Socket.IO messaging, OTP-based password recovery, and Cloudinary
              media integration.
            </p>
            <div className="mt-4 flex gap-4">
              <a href="https://vybe-frontend-08a9.onrender.com" target="_blank" className="text-blue-600">
                Live
              </a>
              <br />
              <a href="https://github.com/sakshisrivastava1/Vybe" target="_blank" className="text-blue-600">
                GitHub
              </a>
            </div>
          </div>

          {/* OneCart */}
          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-2xl font-semibold">OneCart – E-Commerce</h3>
            <p className="mt-3 text-gray-600">
              Full-stack e-commerce application with Razorpay integration,
              JWT authentication, admin dashboard, and scalable REST APIs.
            </p>
            <div className="mt-4 flex gap-4">
              <a href="https://onecart-frontend-aob0.onrender.com" target="_blank" className="text-blue-600">
                Live (User)
              </a>
              <br />
              <a href="https://onecart-admin-vv0e.onrender.com" target="_blank" className="text-blue-600">
                Live (Admin)
              </a>
              <br />
              <a href="https://github.com/sakshisrivastava1/OneCart" target="_blank" className="text-blue-600">
                GitHub
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;

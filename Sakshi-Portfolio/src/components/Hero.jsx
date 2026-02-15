import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center px-6 py-16">
      <div className="max-w-5xl w-full bg-white shadow-lg rounded-2xl p-8 md:p-12">
        
        {/* Name */}
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
          SAKSHI SRIVASTAVA
        </h1>

        {/* Role */}
        <h2 className="mt-2 text-lg md:text-2xl text-gray-700 font-medium">
          Software Developer | Frontend (React.js)
        </h2>

        {/* Contact Info */}
        <div className="mt-4 text-gray-600 text-sm md:text-base space-y-1">
          <p><strong>Phone:</strong> +91 9934043411</p>
          <p><strong>Email:</strong> sakshisrivas33@gmail.com</p>
          <p>
            <strong>GitHub:</strong>{" "}
            <a 
              href="https://github.com/sakshisrivastava1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              github.com/sakshisrivastava1
            </a>
          </p>
          <p>
            <strong>LinkedIn:</strong>{" "}
            <a 
              href="https://www.linkedin.com/in/sakshi-srivastava-817556356"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              linkedin.com/in/sakshi-srivastava-817556356
            </a>
          </p>
        </div>

        {/* About Summary */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">
            About
          </h3>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Aspiring Software Development Engineer with strong foundations in 
            core CS fundamentals (OOPs, DBMS, OS, CN) and hands-on experience 
            building and deploying production-ready MERN applications. Solved 
            150+ DSA problems and skilled in designing REST APIs, authentication 
            systems, and scalable backend services.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Hero;

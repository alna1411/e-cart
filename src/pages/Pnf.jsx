import React from "react";
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-violet-700 to-violet-900 text-white px-5 text-center">
      {/* 404 Text */}
      <h1 className="text-[150px] md:text-[200px] font-extrabold leading-none">
        404
      </h1>

      {/* Message */}
      <h2 className="text-3xl md:text-4xl font-semibold mb-4">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-200 max-w-lg mb-8">
        The page you’re looking for doesn’t exist or has been moved.  
        Let’s get you back to something awesome!
      </p>

      {/* Home Button */}
      <Link
        to="/"
        className="bg-white text-violet-800 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-violet-200 transition duration-300"
      >
        Go Back Home
      </Link>

      {/* Decorative Image */}
      {/* <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgRxkJOFDcNflhf4FP56FA-N8FjhoLY8JbYA&s"
        alt="Not Found Illustration"
        className="w-[250px] md:w-[350px] mt-10 animate-bounce"
      /> */}
    </div>
  );
}

export default PageNotFound;

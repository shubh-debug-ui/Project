// "use client";
// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// export default function Home() {
//   const router = useRouter();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       // User is logged in, show welcome message
//     }
//   }, [router]);

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
//       <main className="flex flex-col items-center justify-center gap-8 px-6 py-12 text-center">
//         <h1 className="text-5xl font-bold text-gray-900">
//           Welcome to Practice Project
//         </h1>
//         <p className="text-xl text-gray-600 max-w-md">
//           A simple authentication and user management system
//         </p>
//         <div className="flex gap-4 mt-4">
//           <Link
//             href="/login"
//             className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
//           >
//             Login
//           </Link>
//           <Link
//             href="/register"
//             className="px-6 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
//           >
//             Register
//           </Link>
//         </div>
//       </main>
//     </div>
//   );
// }
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    // You can add logic if user is logged in
  }, [router]);

  return (
    <div className="home-container">
      <main className="home-main">
        <div className="home-card">
          <h1 className="home-title">Practice Project</h1>
          <p className="home-description">
            Build and test authentication workflows with an elegant UI and secure backend.
          </p>
          <div className="home-buttons">
            <Link href="/login" className="btn btn-login">
              Login
            </Link>
            <Link href="/register" className="btn btn-register">
              Register
            </Link>
          </div>
        </div>
      </main>

      <style jsx>{`
        /* Container & Gradient Background */
        .home-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 20px;
          background: linear-gradient(to bottom right, #c3ddff, #d8b4fe, #c4f0ff);
          font-family: Arial, Helvetica, sans-serif;
        }

        /* Center content */
        .home-main {
          text-align: center;
          animation: fadeIn 1.25s ease-in-out;
        }

        /* Glass Card */
        .home-card {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(12px);
          padding: 40px;
          border-radius: 30px;
          max-width: 400px;
          width: 100%;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        /* Title */
        .home-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 12px;
        }

        /* Description */
        .home-description {
          font-size: 1rem;
          color: #334155;
          margin-bottom: 25px;
          line-height: 1.5;
        }

        /* Buttons Container */
        .home-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
        }

        /* Buttons Common */
        .btn {
          padding: 12px 28px;
          border-radius: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        /* Login Button */
        .btn-login {
          background-color: #3b82f6;
          color: white;
          border: none;
        }

        .btn-login:hover {
          background-color: #2563eb;
          transform: scale(1.05);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        /* Register Button */
        .btn-register {
          background-color: rgba(255, 255, 255, 0.7);
          color: #3b82f6;
          border: 2px solid #3b82f6;
        }

        .btn-register:hover {
          background-color: white;
          transform: scale(1.05);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        /* Fade-in animation */
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

// /* eslint-disable react/no-unescaped-entities */
// /* eslint-disable react/jsx-no-comment-textnodes */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";
// import { useState } from "react";
// import { api } from "../../lib/axios";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const router = useRouter();

//   async function handleLogin(e: React.FormEvent) {
//     e.preventDefault();
//     setError("");
    
//     try {
//       const res = await api.post("/auth/login", { email, password });
//       if (res.data.token) {
//         localStorage.setItem("token", res.data.token);
//         router.push("/dashboard");
//       } else {
//         setError("Invalid response from server");
//       }
//     } catch (err: any) {
//       console.error("Login error:", err);
      
//       // Handle network errors specifically
//       if (err.networkError) {
//         setError("Cannot connect to server. Please make sure the backend is running on http://localhost:3000");
//       } else if (err.response) {
//         // Server responded with an error
//         const errorMessage = 
//           err.response?.data?.message || 
//           err.response?.data?.error || 
//           `Login failed: ${err.response.status} ${err.response.statusText}`;
//         setError(errorMessage);
//       } else {
//         // Other errors
//         setError(err.message || "Login failed. Please check your credentials.");
//       }
//     }
//   }

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
//       <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
//         <h1 className="text-3xl font-bold text-center mb-2 text-gray-900">Welcome Back</h1>
//         <p className="text-center text-gray-600 mb-6">Sign in to your account</p>
//         <form onSubmit={handleLogin} className="space-y-4">
//           <input
//             className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             placeholder="Email"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <input
//             className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             placeholder="Password"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//           {error && <p className="text-red-500 text-sm">{error}</p>}
//           <button
//             type="submit"
//             disabled={!!error && !email && !password}
//             className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Login
//           </button>
//         </form>
//         {/* // eslint-disable-next-line react/jsx-no-comment-textnodes */}
//         <p className="mt-6 text-center text-sm text-gray-600">
//           {/* // eslint-disable-next-line react/no-unescaped-entities, react/no-unescaped-entities */}
//           Don't have an account?{" "}
//           <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium">
//             Register here
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/jsx-no-comment-textnodes */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { api } from "../../lib/axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    
    try {
      const res = await api.post("/auth/login", { email, password });
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        router.push("/dashboard");
      } else {
        setError("Invalid response from server");
      }
    } catch (err: any) {
      console.error("Login error:", err);
      if (err.networkError) {
        setError("Cannot connect to server. Please make sure backend is running on http://localhost:3000");
      } else if (err.response) {
        const errorMessage = 
          err.response?.data?.message || 
          err.response?.data?.error || 
          `Login failed: ${err.response.status} ${err.response.statusText}`;
        setError(errorMessage);
      } else {
        setError(err.message || "Login failed. Please check your credentials.");
      }
    }
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #eff6ff, #e0e7ff)',
      fontFamily: 'Arial, Helvetica, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.9)',
        borderRadius: '20px',
        padding: '40px',
        maxWidth: '400px',
        width: '100%',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: 700,
          textAlign: 'center',
          marginBottom: '8px',
          color: '#1e293b'
        }}>Welcome Back</h1>
        <p style={{
          textAlign: 'center',
          fontSize: '14px',
          marginBottom: '20px',
          color: '#4b5563'
        }}>Sign in to your account</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: '12px',
              borderRadius: '12px',
              border: '1px solid #cbd5e1',
              fontSize: '14px',
              outline: 'none'
            }}
          />
          <input 
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: '12px',
              borderRadius: '12px',
              border: '1px solid #cbd5e1',
              fontSize: '14px',
              outline: 'none'
            }}
          />
          {error && (
            <p style={{
              color: '#b91c1c',
              fontSize: '13px'
            }}>{error}</p>
          )}
          <button 
            type="submit"
            disabled={!!error && !email && !password}
            style={{
              padding: '12px',
              background: '#3b82f6',
              color: '#ffffff',
              fontWeight: 600,
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
        </form>

        <p style={{
          textAlign: 'center',
          fontSize: '14px',
          color: '#4b5563',
          marginTop: '20px'
        }}>
          Don't have an account?{" "}
          <Link href="/register" style={{ color: '#3b82f6', fontWeight: 600, textDecoration: 'none' }}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}


/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
// "use client";
// import { useState } from "react";
// import { api } from "../../lib/axios";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// export default function RegisterPage() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();

//   async function handleRegister(e: React.FormEvent) {
//     e.preventDefault();
//     setError("");
//     setSuccess(false);
//     setLoading(true);

//     try {
//       const response = await api.post("/auth/register", { name, email, password, role });
//       setSuccess(true);
//       // Redirect to login after 1.5 seconds
//       setTimeout(() => {
//         router.push("/login");
//       }, 1500);
//     } catch (err: any) {
//       console.error("Registration error:", err);
      
//       // Handle network errors specifically
//       if (err.networkError) {
//         setError("Cannot connect to server. Please make sure the backend is running on http://localhost:3000");
//       } else if (err.response) {
//         // Server responded with an error
//         setError(err.response?.data?.message || err.response?.data?.error || "Registration failed. Please try again.");
//       } else {
//         // Other errors
//         setError(err.message || "Registration failed. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
//       <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
//         <h1 className="text-3xl font-bold text-center mb-2 text-gray-900">Create Account</h1>
//         <p className="text-center text-gray-600 mb-6">Register as a new student or admin</p>
        
//         <form onSubmit={handleRegister} className="space-y-5">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
//             <input
//               className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               placeholder="John Doe"
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
//             <input
//               className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               placeholder="john@example.com"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
//             <input
//               className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               placeholder="••••••••"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               minLength={6}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
//             <select
//               className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               value={role}
//               onChange={(e) => setRole(e.target.value)}
//             >
//               <option value="student">Student</option>
//               <option value="admin">Admin</option>
//             </select>
//           </div>

//           {success && (
//             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
//               ✓ Registration successful! Redirecting to login...
//             </div>
//           )}
//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
//               {error}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "Creating Account..." : "Register"}
//           </button>
//         </form>

//         <p className="mt-6 text-center text-sm text-gray-600">
//           Already have an account?{" "}
//           <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
//             Login here
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
// "use client";
// import { useState } from "react";
// import { api } from "../../lib/axios";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// export default function RegisterPage() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();

//   async function handleRegister(e: React.FormEvent) {
//     e.preventDefault();
//     setError("");
//     setSuccess(false);
//     setLoading(true);

//     try {
//       const response = await api.post("/auth/register", { name, email, password, role });
//       setSuccess(true);
//       setTimeout(() => router.push("/login"), 1500);
//     } catch (err: any) {
//       console.error("Registration error:", err);
//       if (err.networkError) {
//         setError("Cannot connect to server. Make sure backend is running");
//       } else if (err.response) {
//         setError(err.response?.data?.message || "Registration failed");
//       } else {
//         setError(err.message || "Registration failed");
//       }
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div style={{
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '100vh',
//       background: 'linear-gradient(to bottom right, #f0f4f8, #dbeafe)',
//       fontFamily: 'Arial, Helvetica, sans-serif',
//       padding: '20px'
//     }}>
//       <div style={{
//         background: 'rgba(255, 255, 255, 0.9)',
//         borderRadius: '30px',
//         padding: '40px',
//         maxWidth: '400px',
//         width: '100%',
//         boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
//       }}>
//         <h1 style={{
//           fontSize: '32px',
//           fontWeight: 800,
//           textAlign: 'center',
//           marginBottom: '10px',
//           color: '#3b82f6'
//         }}>Create Account</h1>
//         <p style={{
//           textAlign: 'center',
//           fontSize: '14px',
//           marginBottom: '20px',
//           color: '#374151'
//         }}>Register as Student or Admin to continue</p>

//         <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//           <label>Full Name</label>
//           <input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required
//             style={{ padding: '12px', borderRadius: '15px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }} />

//           <label>Email</label>
//           <input type="email" placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required
//             style={{ padding: '12px', borderRadius: '15px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }} />

//           <label>Password</label>
//           <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
//             style={{ padding: '12px', borderRadius: '15px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }} />

//           <label>Role</label>
//           <select value={role} onChange={(e) => setRole(e.target.value)}
//             style={{ padding: '12px', borderRadius: '15px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}>
//             <option value="student">Student</option>
//             <option value="admin">Admin</option>
//           </select>

//           {success && <div style={{ padding: '10px', borderRadius: '10px', background: '#d1fae5', color: '#065f46', border: '1px solid #10b981', fontSize: '13px' }}>
//             ✓ Registration successful! Redirecting...
//           </div>}

//           {error && <div style={{ padding: '10px', borderRadius: '10px', background: '#fee2e2', color: '#991b1b', border: '1px solid #ef4444', fontSize: '13px' }}>
//             {error}
//           </div>}

//           <button type="submit" disabled={loading}
//             style={{
//               padding: '12px',
//               background: '#3b82f6',
//               color: 'white',
//               fontWeight: 700,
//               border: 'none',
//               borderRadius: '15px',
//               cursor: 'pointer'
//             }}>{loading ? "Creating Account..." : "Register"}</button>
//         </form>

//         <p style={{ textAlign: 'center', fontSize: '14px', color: '#374151', marginTop: '20px' }}>
//           Already have an account? <Link href="/login" style={{ color: '#3b82f6', fontWeight: 600, textDecoration: 'none' }}>Login</Link>
//         </p>
//       </div>
//     </div>
//   );
// }
"use client";
import { useState } from "react";
import { api } from "../../lib/axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      await api.post("/auth/register", { name, email, password, role });
      setSuccess(true);
      setTimeout(() => router.push("/login"), 1500);
    } catch (err: any) {
      if (err.networkError) setError("Cannot connect to server.");
      else if (err.response)
        setError(err.response?.data?.message || "Registration failed");
      else setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        background: "linear-gradient(135deg, #93c5fd, #bfdbfe)",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.97)",
          padding: "42px",
          width: "100%",
          maxWidth: "430px",
          borderRadius: "18px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.18)",
          animation: "fadeIn 0.4s ease",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "32px",
            fontWeight: 800,
            color: "#1e40af",
            marginBottom: "8px",
          }}
        >
          Create Account
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: "15px",
            color: "#475569",
            marginBottom: "25px",
          }}
        >
          Register as Student or Admin
        </p>

        <form
          onSubmit={handleRegister}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <label style={{ fontSize: "14px", fontWeight: 600, color: "#334155" }}>
            Full Name
          </label>
          <input
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              fontSize: "14px",
              outline: "none",
              transition: "0.25s",
            }}
            onFocus={(e) => (e.target.style.boxShadow = "0 0 6px #60a5fa")}
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          />

          <label style={{ fontSize: "14px", fontWeight: 600, color: "#334155" }}>
            Email
          </label>
          <input
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              fontSize: "14px",
              outline: "none",
              transition: "0.25s",
            }}
            onFocus={(e) => (e.target.style.boxShadow = "0 0 6px #60a5fa")}
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          />

          <label style={{ fontSize: "14px", fontWeight: 600, color: "#334155" }}>
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              fontSize: "14px",
              outline: "none",
              transition: "0.25s",
            }}
            onFocus={(e) => (e.target.style.boxShadow = "0 0 6px #60a5fa")}
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          />

          <label style={{ fontSize: "14px", fontWeight: 600, color: "#334155" }}>
            Role
          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              fontSize: "14px",
              outline: "none",
              cursor: "pointer",
              transition: "0.25s",
            }}
            onFocus={(e) => (e.target.style.boxShadow = "0 0 6px #60a5fa")}
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          {success && (
            <div
              style={{
                background: "#d1fae5",
                color: "#065f46",
                padding: "10px",
                borderRadius: "8px",
                fontSize: "13px",
                borderLeft: "4px solid #10b981",
              }}
            >
              ✓ Registration successful! Redirecting...
            </div>
          )}

          {error && (
            <div
              style={{
                background: "#fee2e2",
                color: "#991b1b",
                padding: "10px",
                borderRadius: "8px",
                fontSize: "13px",
                borderLeft: "4px solid #dc2626",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: "10px",
              padding: "12px",
              background:
                "linear-gradient(135deg, #2563eb, #1d4ed8, #3b82f6)",
              color: "white",
              fontWeight: 700,
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "15px",
              transition: "0.3s",
            }}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "18px",
            fontSize: "14px",
            color: "#475569",
          }}
        >
          Already have an account?{" "}
          <Link
            href="/login"
            style={{
              color: "#1e40af",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

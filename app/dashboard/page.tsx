/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
// /* eslint-disable react-hooks/set-state-in-effect */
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
      if (err.networkError) {
        setError("Cannot connect to server.");
      } else if (err.response) {
        setError(err.response?.data?.message || "Registration failed");
      } else {
        setError(err.message || "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="wrapper">
      <div className="card">
        <h1 className="title">Create Account</h1>
        <p className="subtitle">Register as Student or Admin</p>

        <form onSubmit={handleRegister} className="form">
          <label className="label">Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="input"
          />

          <label className="label">Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="input"
          />

          <label className="label">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="input"
          />

          <label className="label">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="input"
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          {success && <div className="success">✓ Registration successful! Redirecting...</div>}

          {error && <div className="error">{error}</div>}

          <button type="submit" disabled={loading} className="button">
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="footer">
          Already have an account?{" "}
          <Link href="/login" className="link">
            Login
          </Link>
        </p>
      </div>

      {/* ------------------ UI CSS ------------------ */}
      <style jsx>{`
        .wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: linear-gradient(135deg, #c3dafe, #e0f2fe);
        }

        .card {
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(18px);
          padding: 40px;
          width: 100%;
          max-width: 420px;
          border-radius: 25px;
          box-shadow: 0 25px 55px rgba(0, 0, 0, 0.15);
          animation: fadeIn 0.5s ease-in-out;
        }

        .title {
          text-align: center;
          font-size: 32px;
          font-weight: 800;
          color: #1d4ed8;
          margin-bottom: 5px;
        }

        .subtitle {
          text-align: center;
          font-size: 14px;
          color: #475569;
          margin-bottom: 20px;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .label {
          font-weight: 600;
          color: #334155;
        }

        .input {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: 1px solid #cbd5e1;
          background: rgba(255, 255, 255, 0.7);
          transition: 0.3s;
          font-size: 14px;
          outline: none;
        }

        .input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.3);
        }

        .button {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #2563eb, #1e40af);
          color: white;
          font-weight: 700;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: 0.3s;
        }

        .button:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e3a8a);
          transform: translateY(-2px);
        }

        .error {
          background: #fee2e2;
          color: #991b1b;
          border-left: 4px solid #dc2626;
          padding: 10px;
          border-radius: 8px;
          font-size: 13px;
        }

        .success {
          background: #d1fae5;
          color: #065f46;
          border-left: 4px solid #10b981;
          padding: 10px;
          border-radius: 8px;
          font-size: 13px;
        }

        .footer {
          text-align: center;
          margin-top: 15px;
          font-size: 14px;
          color: #475569;
        }

        .link {
          color: #2563eb;
          font-weight: 700;
          text-decoration: none;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

// "use client";
// import { create } from "zustand";
// import { api } from "../../lib/axios";

// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: "student" | "admin";
// }

// export interface FormData {
//   name: string;
//   email: string;
//   password: string;
//   role: "student" | "admin";
// }

// interface DashboardStore {
//   token: string | null;
//   currentUser: User | null;
//   users: User[];
//   formData: FormData;
//   showModal: boolean;
//   editingUser: User | null;

//   setToken: (token: string | null) => void;
//   setCurrentUser: (user: User | null) => void;
//   setUsers: (users: User[]) => void;
//   setFormData: (data: Partial<FormData>) => void;
//   setShowModal: (show: boolean) => void;
//   setEditingUser: (user: User | null) => void;

//   login: (email: string, password: string) => Promise<void>;
//   register: (data: FormData) => Promise<void>;
//   fetchUsers: () => Promise<void>;
//   fetchMyProfile: () => Promise<void>;
//   createUser: (data: FormData) => Promise<void>;
//   updateUser: (id: string, data: Partial<FormData>) => Promise<void>;
//   deleteUser: (id: string) => Promise<void>;
//   logout: () => void;
// }

// export const useDashboardStore = create<DashboardStore>((set, get) => ({
//   token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
//   currentUser: null,
//   users: [],
//   formData: { name: "", email: "", password: "", role: "student" },
//   showModal: false,
//   editingUser: null,

//   setToken: (token) => {
//     set({ token });
//     if (typeof window !== "undefined") {
//       if (token) localStorage.setItem("token", token);
//       else localStorage.removeItem("token");
//     }
//   },

//   setCurrentUser: (user) => set({ currentUser: user }),
//   setUsers: (users) => set({ users }),
//   setFormData: (data) => set({ formData: { ...get().formData, ...data } }),
//   setShowModal: (show) => set({ showModal: show }),
//   setEditingUser: (user) => set({ editingUser: user }),

//   login: async (email, password) => {
//     const res = await api.post("/auth/login", { email, password });
//     const { token, user } = res.data;
//     get().setToken(token);
//     get().setCurrentUser(user);
//   },

//   register: async (data) => {
//     await api.post("/auth/register", data);
//   },

//   fetchUsers: async () => {
//     if (!get().token) return;
//     const res = await api.get("/users");
//     get().setUsers(res.data);
//   },

//   fetchMyProfile: async () => {
//     if (!get().token) return;
//     const res = await api.get("/users/me");
//     get().setCurrentUser(res.data);
//   },

//   createUser: async (data) => {
//     await api.post("/users", data);
//     await get().fetchUsers();
//   },

//   updateUser: async (id, data) => {
//     await api.put(`/users/${id}`, data);
//     await get().fetchUsers();
//     await get().fetchMyProfile();
//     set({
//       editingUser: null,
//       formData: { name: "", email: "", password: "", role: "student" },
//       showModal: false,
//     });
//   },

//   deleteUser: async (id) => {
//     await api.delete(`/users/${id}`);
//     await get().fetchUsers();
//   },

//   logout: () => {
//     get().setToken(null);
//     get().setCurrentUser(null);
//   },
// }));

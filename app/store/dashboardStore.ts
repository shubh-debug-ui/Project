// "use client";

// import { create } from "zustand";
// import { api } from "../../lib/axios";

// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: string;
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

//   setToken: (token: string | null) => void;
//   setCurrentUser: (user: User | null) => void;

//   login: (email: string, password: string) => Promise<void>;
//   register: (data: FormData) => Promise<void>;
//   logout: () => void;
// }

// export const useDashboardStore = create<DashboardStore>((set, get) => ({
//   token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
//   currentUser: null,
//   users: [],
//   formData: { name: "", email: "", password: "", role: "student" },

//   setToken: (token) => {
//     set({ token });
//     if (typeof window !== "undefined") {
//       if (token) localStorage.setItem("token", token);
//       else localStorage.removeItem("token");
//     }
//   },

//   setCurrentUser: (user) => set({ currentUser: user }),

//   login: async (email, password) => {
//     const res = await api.post("/auth/login", { email, password });
//     const { token, user } = res.data;
//     get().setToken(token);
//     get().setCurrentUser(user);
//   },

//   register: async (data) => {
//     await api.post("/auth/register", data);
//   },

//   logout: () => {
//     get().setToken(null);
//     get().setCurrentUser(null);
//   },
// }));
"use client";
import { create } from "zustand";
import { api } from "../../lib/axios";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
}

export interface FormData {
  name: string;
  email: string;
  password: string;
  role: "student" | "admin";
}

interface DashboardStore {
  token: string | null;
  currentUser: User | null;
  users: User[];
  formData: FormData;
  showModal: boolean;
  editingUser: User | null;

  setToken: (token: string | null) => void;
  setCurrentUser: (user: User | null) => void;
  setUsers: (users: User[]) => void;
  setFormData: (data: Partial<FormData>) => void;
  setShowModal: (show: boolean) => void;
  setEditingUser: (user: User | null) => void;

  login: (email: string, password: string) => Promise<void>;
  register: (data: FormData) => Promise<void>;
  fetchUsers: () => Promise<void>;
  fetchMyProfile: () => Promise<void>;
  createUser: (data: FormData) => Promise<void>;
  updateUser: (id: string, data: Partial<FormData>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  logout: () => void;
}

export const useDashboardStore = create<DashboardStore>((set, get) => ({
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
  currentUser: null,
  users: [],
  formData: { name: "", email: "", password: "", role: "student" },
  showModal: false,
  editingUser: null,

  setToken: (token) => {
    set({ token });
    if (typeof window !== "undefined") {
      if (token) localStorage.setItem("token", token);
      else localStorage.removeItem("token");
    }
  },

  setCurrentUser: (user) => set({ currentUser: user }),
  setUsers: (users) => set({ users }),
  setFormData: (data) => set({ formData: { ...get().formData, ...data } }),
  setShowModal: (show) => set({ showModal: show }),
  setEditingUser: (user) => set({ editingUser: user }),

  login: async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    const { token, user } = res.data;
    get().setToken(token);
    get().setCurrentUser(user);
  },

  register: async (data) => {
    await api.post("/auth/register", data);
  },

  fetchUsers: async () => {
    if (!get().token) return;
    const res = await api.get("/users");
    get().setUsers(res.data);
  },

  fetchMyProfile: async () => {
    if (!get().token) return;
    const res = await api.get("/users/me");
    get().setCurrentUser(res.data);
  },

  createUser: async (data) => {
    await api.post("/users", data);
    await get().fetchUsers();
  },

  updateUser: async (id, data) => {
    await api.put(`/users/${id}`, data);
    await get().fetchUsers();
    await get().fetchMyProfile();
    set({
      editingUser: null,
      formData: { name: "", email: "", password: "", role: "student" },
      showModal: false,
    });
  },

  deleteUser: async (id) => {
    await api.delete(`/users/${id}`);
    await get().fetchUsers();
  },

  logout: () => {
    get().setToken(null);
    get().setCurrentUser(null);
  },
}));

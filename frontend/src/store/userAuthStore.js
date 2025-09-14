import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { LogOut } from "lucide-react";
import { Socket, io } from "socket.io-client";


const BASE_URL =import.meta.env.NODE==="development" ?"http://localhost:5001" : "/"

const useAuthStore = create((set, get) => ({
    authUser: null,
    isCheckingAuth: true,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,
    onlineUsers: [],
    socket: null,

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get("/auth/check")
            //set from zustand takes in object, and sees what values are new and then changes then in the defined state 
            set({ authUser: res.data })
            // socket 
            get().connectSocket()
        } catch (error) {
            //if backed says not authorised we set auth user to nul
            set({ authUser: null })
            console.error("error in checkAuth", error)
        } finally {
            //regardless set check aut to false finally
            set({ isCheckingAuth: false })
        }
    },
    signup: async (data) => {
        set({ isSigningUp: true })
        try {
            const res = await axiosInstance.post("/auth/signup", data)
            set({ authUser: res.data })
            toast.success("Account created succesfully")
            // socket 
            get().connectSocket()
        } catch (error) {
            toast.error(error.response.data.message)
        } finally {
            set({ isSigningUp: false })
        }
    },
    login: async (data) => {
        console.log("login called")
        set({ isLoggingIn: true })
        try {
            const res = await axiosInstance.post("/auth/login", data)
            set({ authUser: res.data })
            toast.success("Logged in succesfully")
            // socket 


            get().connectSocket()
        } catch (error) {
            toast.error(error.response.data.message)
        } finally {
            set({ isLoggingIn: false })
        }
    },
    logOut: async () => {
        try {
            console.log('logout called')
            await axiosInstance.post('/auth/logout')
            set({ authUser: null })
            toast.success("logged out succesfully")
            get.disconnectSocket()
        } catch (error) {
            toast.error(error.response.data.message)
        }
    },
    updateProfile: async (data) => {
        set({ isUpdatingProfile: true })
        try {
            const res = await axiosInstance.put("/auth/update-profile", data)
            set({ authUser: res.data })
            toast.success("Profile updated succesfully")

        } catch (error) {
            console.log('erro in profile updating', error)
            toast.error(error.response.data.message)
        } finally {
            set({ isUpdatingProfile: false })
        }
    },
    connectSocket: () => {
        const { authUser } = get()
        // if user isnt authenticated or if the socket is already connected
        if (!authUser || get().socket?.conected) return

        const socket = io(BASE_URL, {
            // send user id in query 
            query: {
                userId: authUser._id
            }
        })
        socket.connect()
        console.log("socket connected ")
        // setting it to the socket vairable
        set({ socket: socket })
    

        //
        socket.onAny((event, ...args) => {
            console.log("🔔 Socket event received:", event, args);
        });

        //accepting online user s
        socket.on("getOnlineUsers", (usersIds) => {
            set({ onlineUsers: usersIds })

        })
    },
    disconnectSocket: () => {
        if (get().socket?.connected) get().socket.disonnect()
    }
}))

export default useAuthStore
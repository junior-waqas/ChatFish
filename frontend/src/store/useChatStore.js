import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import axios from "axios";
import { Socket } from "socket.io-client";
import useAuthStore from "./userAuthStore";

export const useChatStore = create((set, get) => ({
    messages: [],
    users: [],
    selectedUser: null,
    isUsersLoading: false,
    isMessagesLoading: false,

    getUsers: async () => {
        set({ isUsersLoading: true })
        try {
            const res = await axiosInstance.get("/messages/users")
            set({ users: res.data })
        } catch (error) {
            toast.error(error.response.data.message)
            console.log("error in get users")
        } finally {
            set({ isUsersLoading: false })
        }
    },
    getMessages: async (userId) => {
        set({ isMessagesLoading: true });
        try {
            const res = await axiosInstance.get(`/messages/${userId}`);
            set({ messages: res.data });
        } catch (error) {
            toast.error(error.response.data.message);
            console.log("erorr in getmaessages")
        } finally {
            set({ isMessagesLoading: false });
        }
    },
    sendMessage: async (messageData) => {
        const { selectedUser, messages } = get();
        try {
            const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
            set({ messages: [...messages, res.data] });
        } catch (error) {
            toast.error(error.response.data.message);
        }
    },

    subscribeToMessages: () => {
        console.log('subscribing to messages ')
        // we only calling subscribe for those people whom we have currently opened 
        const { selectedUser } = get()
        console.log(selectedUser)
        if (!selectedUser) return
        //using this notation coz the usual one works only in functional ocmponents 
        const socket = useAuthStore.getState().socket
         console.log(socket)
        if (!socket) return
       
        // todo: optimize this one later 
        socket.on("newMessage", (newMessage) => {
            // if we opened another user and we got a message from someone else dont add it to message 
            if(newMessage.senderId !== selectedUser._id ) return
            set({
                messages: [...get().messages, newMessage]
            })
            console.log("recieved new message ",newMessage)
           
        })
    },
    unsubscribeFromMessages: () => {
        console.log("unsubscribing from messags ")
        const socket = useAuthStore.getState().socket
        if (!socket) return
        socket.off("newMessage")

    },
    setSelectedUser: (selectedUser) => {
        set({ selectedUser })
    }
}))
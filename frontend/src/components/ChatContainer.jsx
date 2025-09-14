import React, { useEffect } from 'react'
import { useChatStore } from '../store/useChatStore'
import ChatHeader from './ChatHeader'
import MessageInput from './MessageInput'
import MessageSkeleton from './skeletons/MessageSkeleton'
import useAuthStore from '../store/userAuthStore'
import { useRef } from 'react'
import { formatMessageTime } from "../lib/utils";

function ChatContainer() {
  const { messages, getMessages, isMessagesLoading, selectedUser , subscribeToMessages, unsubscribeFromMessages} = useChatStore()
  const messageEndRef = useRef(null);
  const { authUser } = useAuthStore()

  useEffect(() => {
    if (!selectedUser?._id) return; // safeguard
    getMessages(selectedUser._id)
    // subscribe to messages from the selected user 
    subscribeToMessages() 
    return () =>{
      unsubscribeFromMessages() 
    }
  }, [selectedUser._id])

  // auto-scroll on new messages
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])


  // while messages are loading return this 
  if (isMessagesLoading) return (
    <div className='flex-1 flex flex-col overflow-auto'>
      <ChatHeader />
      <MessageSkeleton></MessageSkeleton>
      <MessageInput />
    </div>)
  return (
    <div className="flex-1 flex flex-col overflow-auto">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message,index) => (
          <div
            key={message._id}
            className={`chat ${message.senderId === authUser._id ? "chat-end" : "chat-start"}`}
          >
            <div className=" chat-image avatar">
              <div className="size-10 rounded-full border">
                <img
                  src={
                    message.senderId === authUser._id
                      ? authUser.profilePic || "/avatar.png"
                      : selectedUser.profilePic || "/avatar.png"
                  }
                  alt="profile pic"
                />
              </div>
               
            </div>


            <div className="chat-header mb-1">
              {/* times rendering  */}
              <time className="text-xs opacity-50 ml-1">
                {formatMessageTime(message.createdAt)}
              </time>
            </div>
            {/* chat bubble  */}
            <div className="chat-bubble flex flex-col">
              {/* if we have a text image display it  */}
              {message.image && (
                <img
                  src={message.image}
                  alt="Attachment"
                  className="sm:max-w-[200px] rounded-md mb-2"
                />
              )}
              {/* if we have a text display it  */}
              {message.text && <p>{message.text}</p>}
            </div>
          </div>
        ))}
         <div ref={messageEndRef} />
      </div>
      <MessageInput />
    </div>
  )
}

export default ChatContainer

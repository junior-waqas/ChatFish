import React from 'react'
import useAuthStore from '../store/userAuthStore'
import { Link } from 'react-router-dom'
import { MessageSquare, Settings, User, LogOut} from 'lucide-react'
function Navbar() {
  const { logOut, authUser } = useAuthStore()
  
   return (
    <header
      className=" border-b border-base-300 fixed w-full top-0 z-40 
    backdrop-blur-lg bg-base-100/80"
    >
      {/* nav heigh is 64px  */}
      <div className="container mx-auto px-4 h-16">
        {/* conysnrt for chat and setting icon */}
        <div className="flex items-center justify-between h-full">
          {/* chat icon  */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5 hover:opacity-80 transition-all">
              <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-lg font-bold">ChatFish ₍^. .^₎⟆</h1>
            </Link>
          </div>
         
         {/* setting icon thats a link */}
          <div className="flex items-center gap-2">
            <Link
              to={"/settings"}
              className={`
              btn btn-sm gap-2 transition-colors
              
              `}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </Link>
           
            {/* using short circuting to render if user exsists */}
            {authUser && (
              <>
                <Link to={"/profile"} className={`btn btn-sm gap-2`}>
                  <User className="size-5" />
                  <span className="hidden sm:inline">Profile</span>
                </Link>

                <button className="flex gap-2 items-center btn" onClick={logOut} >
                  <LogOut className="size-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};


export default Navbar

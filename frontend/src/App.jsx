import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import SettingsPage from './pages/SettingsPage'
import SignupPage from './pages/SignupPage'
import { Toaster } from 'react-hot-toast'
import useAuthStore from './store/userAuthStore'
import { Routes, Route, Navigate } from 'react-router-dom'
import { axiosInstance } from './lib/axios'
import { Loader } from 'lucide-react'
import useThemeStore from './store/useThemeStore'
export default function App() {

  const { authUser, checkAuth, isCheckingAuth,onlineUsers } = useAuthStore()
  const {theme} = useThemeStore()
  console.log('online users are: ', onlineUsers)
  //in after every render everything is build form ground all of the file is execute, and since js functions are objects in moemory their memory address chaange and hterefor we can use that as dependency array 
  useEffect(() => {
    checkAuth();
  }, [checkAuth])

  console.log({ authUser })
  if (isCheckingAuth && !authUser) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader className="size-10 animate-spin"></Loader>
      </div>)
  }

  return (
    <div data-theme ={theme}>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={authUser ? <HomePage /> : <Navigate to="/login" />} />  
        <Route path='/signup' element={!authUser ? <SignupPage/> : <Navigate to="/" />}></Route>
        <Route path='/login' element={!authUser ? <LoginPage/> : <Navigate to="/"/>}></Route>
        <Route path='/settings' element={<SettingsPage></SettingsPage>}></Route>
        <Route path='/profile' element={authUser ? <ProfilePage/> : <Navigate to="/login/" />}></Route>
      </Routes>

      <Toaster/>
    </div>
  )
}

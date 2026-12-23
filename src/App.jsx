import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import { Login, Signup } from './pages/Auth'
import Feed from './pages/Feed'
import { ChangePassword, CreatePost, EditPost, PostDetails, Profile } from './pages/Posts'

function Protected(){const {user,loading}=useAuth();if(loading)return <div className="grid min-h-screen place-items-center text-sm text-slate-400">Loading Connectly...</div>;return user?<Outlet/>:<Navigate to="/login" replace/>}
function NotFound(){return <div className="card mx-auto max-w-lg p-10 text-center"><h1 className="text-2xl font-extrabold">Page not found</h1><p className="muted mt-2">The page you're looking for doesn't exist.</p><a href="/" className="btn-primary mt-5">Go home</a></div>}
export default function App(){return <Routes><Route path="/login" element={<Login/>}/><Route path="/signup" element={<Signup/>}/><Route element={<Protected/>}><Route element={<Layout/>}><Route index element={<Feed/>}/><Route path="create" element={<CreatePost/>}/><Route path="edit-post/:id" element={<EditPost/>}/><Route path="post/:id" element={<PostDetails/>}/><Route path="profile" element={<Profile/>}/><Route path="change-password" element={<ChangePassword/>}/></Route></Route><Route path="*" element={<NotFound/>}/></Routes>}

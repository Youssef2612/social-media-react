import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Home, UserRound, Plus, KeyRound, LogOut, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const links = [{ to: '/', label: 'Home', icon: Home }, { to: '/create', label: 'Create post', icon: Plus }, { to: '/profile', label: 'My profile', icon: UserRound }, { to: '/change-password', label: 'Password', icon: KeyRound }]
  const active = ({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive ? 'bg-blue-50 text-brand' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`
  return <div className="min-h-screen"><header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur"><div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4"><button onClick={() => navigate('/')} className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white"><Sparkles size={20}/></span><span className="text-xl font-extrabold tracking-tight">connectly<span className="text-brand">.</span></span></button><div className="flex items-center gap-3"><span className="hidden text-sm font-semibold text-slate-600 sm:block">{user?.name || user?.username || 'Welcome'}</span><button onClick={() => { logout(); navigate('/login') }} className="btn-light !px-3 !py-2"><LogOut size={16}/><span className="hidden sm:inline">Log out</span></button></div></div></header><div className="mx-auto grid max-w-6xl gap-6 px-4 py-7 md:grid-cols-[220px_minmax(0,1fr)]"><aside className="card h-fit p-3 md:sticky md:top-24">{links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} end={to==='/'} className={active}><Icon size={18}/>{label}</NavLink>)}</aside><main className="min-w-0"><Outlet/></main></div></div>
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, RefreshCw, Users } from 'lucide-react'
import { postService } from '../services/social'
import { getError } from '../services/api'
import { useAuth } from '../context/AuthContext'
import PostCard from '../components/PostCard'

const postsFrom = r => r?.data?.posts || r?.data?.items || r?.posts || []
export default function Feed(){
  const {user}=useAuth(); const [posts,setPosts]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState(''); const [page,setPage]=useState(1)
  const load=async()=>{setLoading(true);setError('');try{const r=await postService.list(page);setPosts(postsFrom(r))}catch(e){setError(getError(e))}finally{setLoading(false)}}
  useEffect(()=>{load()},[page])
  const remove=async id=>{if(!confirm('Delete this post?'))return;try{await postService.remove(id);setPosts(p=>p.filter(x=>x._id!==id))}catch(e){alert(getError(e))}}
  return <div className="mx-auto max-w-3xl space-y-5"><div className="rounded-2xl bg-gradient-to-r from-[#203fba] to-[#5278ed] p-6 text-white shadow-soft sm:p-8"><p className="text-sm font-semibold text-blue-100">YOUR COMMUNITY, YOUR SPACE</p><h1 className="mt-2 text-3xl font-extrabold">Good to see you{user?.name?`, ${user.name.split(' ')[0]}`:''}.</h1><p className="mt-2 max-w-lg text-sm leading-6 text-blue-100">Share what’s on your mind, discover new perspectives, and stay connected.</p><Link to="/create" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-brand"><Plus size={17}/> Create a post</Link></div><div className="flex items-center justify-between"><div><h2 className="text-xl font-extrabold">Community feed</h2><p className="muted mt-1">The latest posts from everyone.</p></div><button onClick={load} className="btn-light" disabled={loading}><RefreshCw size={16}/> Refresh</button></div>{loading?<div className="card p-10 text-center text-sm text-slate-400">Loading posts...</div>:error?<div className="card p-8 text-center"><p className="text-sm text-rose-500">{error}</p><button className="btn-primary mt-4" onClick={load}>Try again</button></div>:posts.length===0?<div className="card p-10 text-center"><Users className="mx-auto text-slate-300" size={34}/><h3 className="mt-3 font-bold">No posts yet</h3><p className="muted mt-1">Be the first to share something.</p></div>:posts.map(post=><PostCard key={post._id} post={post} currentUser={user} onDelete={remove}/>)}<div className="flex justify-between"><button className="btn-light" disabled={page===1} onClick={()=>setPage(p=>p-1)}>Previous</button><span className="self-center text-sm text-slate-400">Page {page}</span><button className="btn-light" disabled={posts.length<10} onClick={()=>setPage(p=>p+1)}>Next</button></div></div>
}

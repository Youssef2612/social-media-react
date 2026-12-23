import { Link } from 'react-router-dom'
import { MessageCircle, Image as ImageIcon, UserRound } from 'lucide-react'
export function getPostUser(post) { return post?.user || post?.owner || {} }
export function getPostText(post) { return post?.body || post?.content || '' }
export function getPostImage(post) { return post?.image || post?.photo || '' }
export default function PostCard({ post, onDelete, currentUser }) {
  const author = getPostUser(post)
  const mine = currentUser && (author?._id === currentUser?._id || author?.id === currentUser?.id)
  const date = post?.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Recently'
  return <article className="card overflow-hidden p-5"><div className="flex items-center gap-3"><div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-blue-50 text-brand">{author?.photo ? <img src={author.photo} className="h-full w-full object-cover"/> : <UserRound size={20}/>}</div><div className="min-w-0 flex-1"><p className="truncate font-bold">{author?.name || author?.username || 'Connectly member'}</p><p className="text-xs text-slate-400">{date}</p></div>{mine && onDelete && <button onClick={() => onDelete(post._id)} className="text-xs font-semibold text-rose-500 hover:text-rose-700">Delete</button>}</div><Link to={`/post/${post?._id}`} className="mt-4 block"><p className="whitespace-pre-wrap break-words leading-7 text-slate-700">{getPostText(post)}</p>{getPostImage(post) && <img src={getPostImage(post)} alt="Post attachment" className="mt-4 max-h-[480px] w-full rounded-xl bg-slate-50 object-contain"/>}</Link><div className="mt-4 flex items-center gap-5 border-t border-slate-100 pt-4 text-sm text-slate-400"><span className="flex items-center gap-2"><MessageCircle size={17}/>{post?.commentsCount ?? post?.comments?.length ?? 0} comments</span>{getPostImage(post) && <span className="flex items-center gap-2"><ImageIcon size={17}/>Photo</span>}<Link to={`/post/${post?._id}`} className="ml-auto font-semibold text-brand">View post</Link></div></article>
}

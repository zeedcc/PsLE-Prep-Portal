import React, { useState } from 'react';
import { Users, Send, MessageCircle, Heart, PlusCircle, AlertCircle } from 'lucide-react';

interface ReferralPost {
  id: string;
  authorName: string;
  authorEmail: string;
  role: string;
  title: string;
  body: string;
  likes: number;
  comments: { author: string; text: string; time: string }[];
  tags: string[];
  time: string;
}

const INITIAL_POSTS: ReferralPost[] = [];

export default function ColleagueReferrals() {
  const [posts, setPosts] = useState<ReferralPost[]>(() => {
    try {
      const stored = localStorage.getItem('yuki_colleague_referrals_v2');
      // If we got the old default posts which had 'bulletin-1' or 'bulletin-2', clear them or empty list.
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.some((p: any) => p.id === 'bulletin-1' || p.id === 'bulletin-2')) {
          localStorage.removeItem('yuki_colleague_referrals_v2');
          return [];
        }
        return parsed;
      }
      return [];
    } catch {
      return [];
    }
  });

  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newTags, setNewTags] = useState('');
  const [userCommentText, setUserCommentText] = useState<Record<string, string>>({});

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;

    const parsedTags = newTags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newPost: ReferralPost = {
      id: Date.now().toString(),
      authorName: 'Guest Scholar 🐾',
      authorEmail: 'visitor@reviewer.ph',
      role: 'Reviewer Member',
      title: newTitle,
      body: newBody,
      likes: 0,
      comments: [],
      tags: parsedTags.length > 0 ? parsedTags : ['General Study Group'],
      time: 'Just now'
    };

    const next = [newPost, ...posts];
    setPosts(next);
    localStorage.setItem('yuki_colleague_referrals_v2', JSON.stringify(next));

    setNewTitle('');
    setNewBody('');
    setNewTags('');
    alert('Post pinned to the Peer Bulletin Board! 📣');
  };

  const handleLikePost = (id: string) => {
    const next = posts.map((p) => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    setPosts(next);
    localStorage.setItem('yuki_colleague_referrals_v2', JSON.stringify(next));
  };

  const handleAddComment = (postId: string) => {
    const text = userCommentText[postId];
    if (!text || !text.trim()) return;

    const next = posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, { author: 'Future Psychologist ✨', text: text, time: 'Just now' }]
        };
      }
      return p;
    });

    setPosts(next);
    localStorage.setItem('yuki_colleague_referrals_v2', JSON.stringify(next));

    setUserCommentText((prev) => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">🤝📬</div>
        <div>
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            Peer Bulletin
          </span>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43] mt-2 flex items-center gap-2">
            Polished Peer Bulletin Board 🩺
          </h2>
          <p className="text-xs text-pink-950/80 mt-1 max-w-xl leading-relaxed">
            Collaborate with fellow Psychologist Licensure Exam (PsLE) candidates! Share study shortcuts, mnemonics, review schedules, and coordinate on difficult Abnormal Psychology concepts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Discussion Posts Board */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-display font-semibold text-xs text-[#2C1E43] flex items-center gap-2">
            <span>Active Bulletin Posts ({posts.length})</span>
          </h3>

          {posts.length === 0 ? (
            <div className="bg-white rounded-3xl border-2 border-dashed border-[#FFD1DC] p-12 text-center text-gray-400">
              <Users className="w-8 h-8 mx-auto stroke-1 mb-2 text-pink-300" />
              <p className="text-xs font-sans">No bulletin posts yet. Be the first to pin a helpful study guide!</p>
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-3xl border-2 border-[#FFD1DC] p-5 shadow-xs space-y-3 transition-all hover:border-[#FFBACF]"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#FFEBF0] text-[#FF5D8F] flex items-center justify-center font-bold text-xs border border-pink-150">
                      {post.authorName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-display font-bold text-[#2C1E43]">{post.authorName}</h4>
                      <p className="text-[9px] text-pink-700 font-bold font-sans">
                        {post.role} &bull; {post.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1 flex-wrap justify-end">
                    {post.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-full bg-[#F2EFFC] text-[#6E4AC2] text-[8.5px] font-bold border border-violet-100"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h5 className="font-display font-bold text-xs text-[#2C1E43] mt-1">{post.title}</h5>
                  <p className="text-xs text-gray-755 leading-relaxed font-sans whitespace-pre-wrap">{post.body}</p>
                </div>

                {/* Feed interactions */}
                <div className="flex items-center gap-4 pt-2 border-t border-dashed border-[#FFE3E8] text-[10.5px]">
                  <button
                    onClick={() => handleLikePost(post.id)}
                    className="flex items-center gap-1 text-pink-700 font-semibold hover:text-[#FF4D6D] bg-transparent cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 fill-pink-50" /> Like ({post.likes})
                  </button>
                  <span className="flex items-center gap-1 text-purple-700 font-semibold">
                    <MessageCircle className="w-3.5 h-3.5" /> Comments ({post.comments.length})
                  </span>
                </div>

                {/* Comments details section */}
                {post.comments.length > 0 && (
                  <div className="bg-[#FFFDFB] p-3 rounded-2xl border border-pink-100/60 space-y-2 mt-2">
                    {post.comments.map((comment, cIdx) => (
                      <div key={cIdx} className="text-[10px] sm:text-[10.5px] pb-1.5 last:pb-0 border-b border-dashed border-pink-100/40 last:border-0 animate-fade-in">
                        <span className="font-bold text-pink-900 block">
                          {comment.author} &bull; <span className="font-normal text-gray-400 font-sans text-[9px]">{comment.time}</span>
                        </span>
                        <p className="text-gray-700 mt-0.5 font-sans leading-normal">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add comment form */}
                <div className="flex gap-2 pt-1 flex-col sm:flex-row">
                  <input
                    type="text"
                    placeholder="Offer study guidance, mnemonics, or comment on this topic..."
                    value={userCommentText[post.id] || ''}
                    onChange={(e) =>
                      setUserCommentText((prev) => ({ ...prev, [post.id]: e.target.value }))
                    }
                    className="flex-1 bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1.5 text-[10.5px] text-gray-800 placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] focus:border-transparent transition-all"
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#9F8CB6] hover:bg-[#86739E] text-white font-display font-semibold text-[10.5px] cursor-pointer"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Create Bulletin Thread */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
            <h3 className="font-display font-semibold text-xs text-[#2C1E43] pb-2 border-b-2 border-dashed border-[#FFE3E8] flex items-center gap-1.5">
              <span>📣 Create Bulletin Post</span>
            </h3>

            <form onSubmit={handleCreatePost} className="space-y-3.5">
              <div>
                <label className="text-[9.5px] text-pink-700 font-bold uppercase tracking-wider block mb-1">
                  Post Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tips on reviewing the Code of Ethics"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] transition-all"
                />
              </div>

              <div>
                <label className="text-[9.5px] text-pink-700 font-bold uppercase tracking-wider block mb-1">
                  Content / Study Cheat Sheet
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Type your study shortcuts, resources, questions, or helpful notes for the licensure exam here..."
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs text-gray-850 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] transition-all font-sans leading-relaxed"
                />
              </div>

              <div>
                <label className="text-[9.5px] text-pink-700 font-bold uppercase tracking-wider block mb-1">
                  Tags (Comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ethics, DSM-5, Psychometrics"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs text-gray-850 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white py-2.5 rounded-2xl font-display font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" /> Pin to Bulletin Board
              </button>
            </form>
          </div>

          {/* Guidelines block */}
          <div className="bg-[#FFF9EE] p-4 rounded-2xl border-2 border-[#FCDCB4] space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold font-display text-xs">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Reviewer Code of Conduct</span>
            </div>
            <p className="text-[10px] text-amber-900 leading-normal font-sans font-medium">
              Keep the board dedicated to studying and mock assistance. Redact any sensitive credentials or personal identities to preserve dignity and professional standards!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

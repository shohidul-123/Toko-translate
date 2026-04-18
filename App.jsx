import { useMemo, useState } from 'react'
import './App.css'

const storySeed = [
  { id: 1, name: 'Aarav', color: '#f97316' },
  { id: 2, name: 'Zoya', color: '#ec4899' },
  { id: 3, name: 'Ravi', color: '#8b5cf6' },
  { id: 4, name: 'Meher', color: '#06b6d4' },
  { id: 5, name: 'Kabir', color: '#22c55e' },
  { id: 6, name: 'Sara', color: '#ef4444' },
]

const postSeed = [
  {
    id: 101,
    user: 'wanderer.ria',
    location: 'Jaipur, Rajasthan',
    caption: 'Pink City ki shaam aur chai ☕✨',
    likes: 582,
    comments: 34,
    colorA: '#f59e0b',
    colorB: '#ec4899',
  },
  {
    id: 102,
    user: 'fit.vik',
    location: 'Marine Drive, Mumbai',
    caption: 'Morning run done. Aaj ka goal complete ✅',
    likes: 741,
    comments: 51,
    colorA: '#06b6d4',
    colorB: '#3b82f6',
  },
  {
    id: 103,
    user: 'foodie.naina',
    location: 'Connaught Place, Delhi',
    caption: 'Best pasta spot found! Save this place 🍝',
    likes: 923,
    comments: 89,
    colorA: '#f43f5e',
    colorB: '#8b5cf6',
  },
]

function App() {
  const [likedPostIds, setLikedPostIds] = useState([])
  const [followingUsers, setFollowingUsers] = useState(['Ayesha', 'Kunal'])

  const suggestedUsers = useMemo(
    () => [
      { id: 'u1', name: 'Ayesha', reason: '2 mutual followers' },
      { id: 'u2', name: 'Kunal', reason: 'Travel creator' },
      { id: 'u3', name: 'Sneha', reason: 'Follows your friends' },
      { id: 'u4', name: 'Dev', reason: 'Popular in tech' },
    ],
    [],
  )

  const toggleLike = (postId) => {
    setLikedPostIds((previous) =>
      previous.includes(postId) ? previous.filter((id) => id !== postId) : [...previous, postId],
    )
  }

  const toggleFollow = (name) => {
    setFollowingUsers((previous) =>
      previous.includes(name) ? previous.filter((user) => user !== name) : [...previous, name],
    )
  }

  return (
    <div className="insta-app">
      <aside className="left-panel">
        <h1 className="logo">InstaClone</h1>
        <nav>
          <button className="menu-btn active">🏠 Home</button>
          <button className="menu-btn">🔍 Search</button>
          <button className="menu-btn">🎬 Reels</button>
          <button className="menu-btn">💬 Messages</button>
          <button className="menu-btn">❤️ Notifications</button>
          <button className="menu-btn">➕ Create</button>
          <button className="menu-btn">👤 Profile</button>
        </nav>
      </aside>

      <main className="feed-panel">
        <section className="stories">
          {storySeed.map((story) => (
            <button key={story.id} className="story-item" type="button">
              <span className="story-ring" style={{ '--ring-color': story.color }}>
                <span className="story-avatar">{story.name[0]}</span>
              </span>
              <span className="story-name">{story.name}</span>
            </button>
          ))}
        </section>

        <section className="posts">
          {postSeed.map((post) => {
            const isLiked = likedPostIds.includes(post.id)
            const likeCount = isLiked ? post.likes + 1 : post.likes

            return (
              <article key={post.id} className="post-card">
                <header className="post-header">
                  <div>
                    <h3>{post.user}</h3>
                    <p>{post.location}</p>
                  </div>
                  <button type="button" className="ghost-btn">
                    ⋯
                  </button>
                </header>

                <div
                  className="post-image"
                  style={{
                    background: `linear-gradient(135deg, ${post.colorA}, ${post.colorB})`,
                  }}
                >
                  <span>Photo Preview</span>
                </div>

                <div className="post-actions">
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    className={isLiked ? 'liked' : ''}
                  >
                    {isLiked ? '❤️' : '🤍'} Like
                  </button>
                  <button type="button">💬 Comment</button>
                  <button type="button">📤 Share</button>
                </div>

                <p className="metrics">
                  <strong>{likeCount.toLocaleString()} likes</strong> · {post.comments} comments
                </p>
                <p className="caption">
                  <strong>{post.user}</strong> {post.caption}
                </p>
              </article>
            )
          })}
        </section>
      </main>

      <aside className="right-panel">
        <div className="profile-card">
          <div className="avatar">Y</div>
          <div>
            <h3>you.dev</h3>
            <p>Yashika</p>
          </div>
        </div>

        <div className="suggestions">
          <div className="suggestion-head">
            <h4>Suggested for you</h4>
            <button type="button">See all</button>
          </div>

          {suggestedUsers.map((user) => {
            const isFollowing = followingUsers.includes(user.name)
            return (
              <div key={user.id} className="suggestion-row">
                <div className="mini-avatar">{user.name[0]}</div>
                <div>
                  <h5>{user.name}</h5>
                  <p>{user.reason}</p>
                </div>
                <button type="button" onClick={() => toggleFollow(user.name)}>
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            )
          })}
        </div>
      </aside>
    </div>
  )
}

export default App

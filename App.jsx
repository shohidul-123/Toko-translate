import './App.css'

const stories = [
  { id: 1, name: 'Aarav', color: '#ff7a18' },
  { id: 2, name: 'Maya', color: '#f953c6' },
  { id: 3, name: 'Kabir', color: '#43cea2' },
  { id: 4, name: 'Riya', color: '#185a9d' },
  { id: 5, name: 'Sana', color: '#f12711' },
  { id: 6, name: 'Dev', color: '#8360c3' },
]

const posts = [
  {
    id: 1,
    user: 'traveldiaries',
    location: 'Manali, India',
    caption: 'Subah ki chai + pahadon ka view = perfect day ☕🏔️',
    likes: '18,421',
    time: '2 hours ago',
  },
  {
    id: 2,
    user: 'foodie.soul',
    location: 'Delhi',
    caption: 'Street style momos! Kya aap spicy sauce lover ho? 🌶️',
    likes: '9,872',
    time: '5 hours ago',
  },
]

const suggestions = [
  { id: 1, name: 'art.by.tina', reason: 'Followed by maya_07' },
  { id: 2, name: 'fit.with.rahul', reason: 'Popular in fitness' },
  { id: 3, name: 'codewithneha', reason: 'New to Instagram' },
]

function Avatar({ name, size = 44, color = '#fc466b' }) {
  return (
    <div
      className="flex items-center justify-center rounded-full text-white font-bold"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${color}, #3f5efb)`,
      }}
    >
      {name.slice(0, 1).toUpperCase()}
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#262626]">
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <h1 className="text-2xl font-bold tracking-tight">Instagram Lite</h1>
          <input
            className="w-56 rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm outline-none focus:border-gray-500"
            placeholder="Search"
          />
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-[220px_minmax(0,1fr)_300px]">
        <aside className="hidden lg:block">
          <nav className="space-y-2 rounded-xl border border-gray-200 bg-white p-3">
            {['Home', 'Explore', 'Reels', 'Messages', 'Notifications', 'Create', 'Profile'].map((item) => (
              <button
                key={item}
                className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition hover:bg-gray-100"
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        <section className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex gap-4 overflow-x-auto pb-1">
              {stories.map((story) => (
                <div key={story.id} className="min-w-[70px] text-center">
                  <div className="mx-auto rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                    <div className="rounded-full bg-white p-[2px]">
                      <Avatar name={story.name} color={story.color} size={56} />
                    </div>
                  </div>
                  <p className="mt-2 truncate text-xs">{story.name}</p>
                </div>
              ))}
            </div>
          </div>

          {posts.map((post) => (
            <article key={post.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Avatar name={post.user} size={40} />
                  <div>
                    <p className="text-sm font-semibold">{post.user}</p>
                    <p className="text-xs text-gray-500">{post.location}</p>
                  </div>
                </div>
                <button className="text-xl">•••</button>
              </div>

              <div className="grid h-80 place-items-center bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 text-center">
                <p className="px-8 text-lg font-semibold text-gray-700">Sample Post Image Area</p>
              </div>

              <div className="space-y-2 p-4">
                <div className="flex gap-4 text-xl">
                  <button>❤️</button>
                  <button>💬</button>
                  <button>📤</button>
                </div>
                <p className="text-sm font-semibold">{post.likes} likes</p>
                <p className="text-sm">
                  <span className="mr-2 font-semibold">{post.user}</span>
                  {post.caption}
                </p>
                <p className="text-xs uppercase tracking-wide text-gray-400">{post.time}</p>
              </div>
            </article>
          ))}
        </section>

        <aside className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="mb-4 flex items-center gap-3">
              <Avatar name="you" size={46} color="#f093fb" />
              <div>
                <p className="text-sm font-semibold">your_profile</p>
                <p className="text-xs text-gray-500">Switch</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-500">Suggestions for you</p>
                <button className="text-xs font-semibold">See all</button>
              </div>

              {suggestions.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={item.name} size={36} color="#4facfe" />
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.reason}</p>
                    </div>
                  </div>
                  <button className="text-xs font-semibold text-blue-500">Follow</button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-gray-400">
            About · Help · API · Privacy · Terms · Locations · Language · Meta Verified
          </p>
        </aside>
      </main>
    </div>
  )
}

export default App

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from './components/Card'

const App = () => {
  const [userData, setUserData] = useState([])
  const [idx, setIdx] = useState(1)
  const [loading, setLoading] = useState(false)

  const getData = async () => {
    setLoading(true)
    const res = await axios.get(
      `https://picsum.photos/v2/list?page=${idx}&limit=19`
    )
    setUserData(res.data)
    setLoading(false)
  }

  useEffect(() => {
    getData()
  }, [idx])

  return (
    <div className="bg-black h-screen text-white relative">
      
      {/* Page number */}
      <h1 className="fixed bg-red-400 rounded-2xl p-3 text-xs right-4 top-4 z-50">
        {idx}
      </h1>

      {/* CONTENT AREA */}
      <div className="p-4 pb-24 min-h-screen relative">
        <div className="flex flex-wrap gap-4">
          {userData.map((e) => (
            <div key={e.id}>
              <Card e={e} />
              <h2 className="text-sm">{e.author}</h2>
            </div>
          ))}
        </div>

        {/* LOADING OVERLAY */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <h3 className="text-gray-300 text-sm font-semibold">
              Loading...
            </h3>
          </div>
        )}
      </div>

      {/* FIXED BUTTON BAR */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-700 p-4 flex justify-center gap-6">
        <button
          className={`bg-amber-400 text-black px-4 py-2 font-bold active:scale-90 rounded-xl
            ${idx === 1
              ? 'opacity-50 cursor-not-allowed active:scale-100'
              : 'active:90'
            }
          `}
          style={{opacity:idx == 1 ? 0.5 : 1}}
          onClick={() => idx > 1 && setIdx(idx - 1)}
        >
          Prev
        </button>

        <h4 className="font-semibold">Page {idx}</h4>

        <button
          className="bg-amber-400 text-black px-4 py-2 font-bold active:scale-90 rounded-xl"
          onClick={() => setIdx(idx + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App

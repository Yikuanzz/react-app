import { Link } from 'react-router'
import { useBearStore } from '@/store/userStore'

export default function Home() {
  const bears = useBearStore(state => state.bears)
  const increase = useBearStore(state => state.increase)
  const decrease = useBearStore(state => state.decrease)
  const reset = useBearStore(state => state.reset)

  return (
    <div>
      <div className="min-h-screen p-8">
        <nav className="mb-8 space-x-4">
          <Link to="/" className="text-blue-600 hover:underline">
            首页
          </Link>
          <Link to="/about" className="text-blue-600 hover:underline">
            关于
          </Link>
        </nav>
        <h1 className="text-3xl font-bold mb-4">首页</h1>

        <div className="mt-8 p-6 bg-gray-100 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Zustand Demo 🐻</h2>
          <p className="text-lg mb-4">
            熊的数量: <span className="font-bold text-blue-600">{bears}</span>
          </p>

          <div className="space-x-4">
            <button
              onClick={() => increase(1)}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              +1 熊
            </button>
            <button
              onClick={() => decrease(1)}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              -1 熊
            </button>
            <button
              onClick={() => reset()}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              重置
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

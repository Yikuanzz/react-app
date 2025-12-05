import { Link } from 'react-router'
import { useBearStore } from '@/store/userStore'

export default function About() {
  const bears = useBearStore(state => state.bears)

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
        <h1 className="text-3xl font-bold mb-4">关于</h1>
        <p className="mb-4">欢迎来到关于页面！</p>

        <div className="mt-8 p-6 bg-blue-100 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">状态共享演示 ✨</h2>
          <p className="text-lg">
            即使在关于页面，也能看到熊的数量:{' '}
            <span className="font-bold text-blue-600">{bears}</span>
          </p>
          <p className="text-sm text-gray-600 mt-2">这说明状态是全局共享的哦～</p>
        </div>
      </div>
    </div>
  )
}

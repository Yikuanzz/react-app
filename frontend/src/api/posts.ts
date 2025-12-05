import { request } from './http'

interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export const getPosts = () => request<Post[]>('/posts')
export const getPost = (id: number) => request<Post>(`/posts/${id}`)

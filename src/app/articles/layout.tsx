import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Articles',
  description: 'News, updates, athlete stories, and competition coverage from Lifting Social.',
}

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return children
}

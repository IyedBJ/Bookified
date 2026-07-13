import HeroSection from '@/components/HeroSection'
import BookCard from '@/components/BookCard'
import { sampleBooks } from '@/lib/constants'
import React from 'react'

const page = () => {
  return (
    <main className="wrapper container">
      <HeroSection />

      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--text-primary)]">Popular books</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Pick a book and start your conversation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sampleBooks.map((book) => (
            <BookCard
              key={book._id}
              title={book.title}
              author={book.author}
              coverURL={book.coverURL}
              slug={book.slug}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default page

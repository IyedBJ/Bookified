"use client"

import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { usePathname } from 'next/navigation' 

const navItems = [
  { name: 'Library', href: '/' },
  { name: 'Add New', href: '/books/new' }
];

const Navbar = () => {
  const pathName = usePathname(); 

  return (
    <header className="w-full fixed bg-transparent-100 border-b border-white/5 z-50">
      <div className="navbar-height py-4 flex justify-between items-center">
        
        <Link href="/" className="flex gap-0.5 items-center">
          <Image src="/assets/logo.png" alt="bookified" width={42} height={26}/>
          <span className="logo-text">Bookified</span>
        </Link>

        <nav className="w-fit flex gap-7.5 items-center">
          {navItems.map((item) => {
            const isActive = pathName === item.href || (item.href !== '/' && pathName.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`nav-link-base mr-5 ${
  isActive ? 'nav-link-active' : 'text-gray-400 hover:opacity-70 hover:text-gray-300 transition duration-300 ease-in-out'
}`}
              >
                {item.name}
              </Link>
            );
          })}

<div className="ml-4 flex items-center gap-7.5 mr-5">
  <Show when="signed-out">
    <SignInButton mode="modal">
      <button className="rounded-full border border-zinc-200 bg-brown px-4 py-2 text-sm font-medium text-zinc-600 transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 active:scale-95">
        Sign In
      </button>
    </SignInButton>
    
    <SignUpButton mode="modal">
      <button className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-zinc-800 hover:shadow-md active:scale-95">
        Sign Up
      </button>
    </SignUpButton>
  </Show>

  <Show when="signed-in">
    {/* Conteneur pour s'assurer que le UserButton de Clerk est parfaitement centré */}
    <div className="flex items-center justify-center transition-transform duration-200 hover:scale-105">
      <UserButton 
        appearance={{
          elements: {
            userButtonAvatarBox: "w-9 h-9 border border-white/10" // Optionnel : ajuste la taille de l'avatar pour matcher tes boutons
          }
        }}
      />
    </div>
  </Show>
</div>
        </nav>

      </div>
    </header>
  )
}

export default Navbar
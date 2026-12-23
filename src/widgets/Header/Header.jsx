'use client'

import { useState } from 'react'
import { User, ShoppingCart } from 'lucide-react'
import styles from './Header.module.css'
import Image from 'next/image'
import { Auth } from '@/features/Auth/Auth'
import { Cart } from '@/features/Cart/Cart'

export function Header() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  return (
    <>
      <header className={styles.header}>
        <div className={styles.header__container}>
          <div className={styles.header__logo}>
            <Image src="/logo.jpg" alt="Logo" width={40} height={40} className={styles.logo} />
            <span className={styles.header__logo_text}>ImageGallery</span>
          </div>

          <div className={styles.header__actions}>
            <button 
              className={styles.header__cart}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className={styles.header__cart_badge}>
                  {cartCount}
                </span>
              )}
            </button>
            
            <button 
              className={styles.header__auth}
              onClick={() => setIsAuthOpen(true)}
            >
              <User size={24} />
              <span className={styles.header__auth_text}>Войти</span>
            </button>
          </div>
        </div>
      </header>

      <Auth 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />
      
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cartCount={cartCount}
        setCartCount={setCartCount}
      />
    </>
  )
}
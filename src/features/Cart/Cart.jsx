'use client'

import { X, ShoppingBag } from 'lucide-react'
import styles from './Cart.module.css'

export function Cart({ isOpen, onClose, cartCount }) {
  if (!isOpen) return null

  return (
    <div className={styles.cart_modal}>
      <div className={styles.cart_modal__overlay} onClick={onClose}></div>
      <div className={styles.cart_modal__content}>
        <div className={styles.cart_modal__header}>
          <h2 className={styles.cart_modal__title}>
            <ShoppingBag size={24} />
            Корзина
          </h2>
          <button onClick={onClose} className={styles.cart_modal__close}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.cart__body}>
          {cartCount === 0 ? (
            <div className={styles.cart__empty}>
              <ShoppingBag size={64} color="#bdc3c7" />
              <p className={styles.cart__empty_text}>Корзина пуста</p>
              <p className={styles.cart__empty_hint}>
                Добавьте понравившиеся изображения в корзину
              </p>
            </div>
          ) : (
            <div className={styles.cart__items}>
              <p>В корзине {cartCount} изображений</p>
            </div>
          )}
        </div>

        {cartCount > 0 && (
          <div className={styles.cart__footer}>
            <button className={styles.cart__checkout}>
              Перейти к оформлению
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
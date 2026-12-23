'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import styles from './Auth.module.css'

export function Auth({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(isLogin ? 'Вход:' : 'Регистрация:', { email, password })
    onClose()
  }

  return (
    <div className={styles.auth_modal}>
      <div className={styles.auth_modal__overlay} onClick={onClose}></div>
      <div className={styles.auth_modal__content}>
        <div className={styles.auth_modal__header}>
          <h2 className={styles.auth_modal__title}>
            {isLogin ? 'Вход в аккаунт' : 'Регистрация'}
          </h2>
          <button onClick={onClose} className={styles.auth_modal__close}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.auth__form}>
          <div className={styles.auth__field}>
            <label className={styles.auth__label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.auth__input}
              placeholder="Ваш email"
              required
            />
          </div>

          <div className={styles.auth__field}>
            <label className={styles.auth__label}>Пароль</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.auth__input}
              placeholder="Ваш пароль"
              required
            />
          </div>

          <button type="submit" className={styles.auth__submit}>
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <div className={styles.auth__toggle}>
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className={styles.auth__toggle_button}
          >
            {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
          </button>
        </div>
      </div>
    </div>
  )
}
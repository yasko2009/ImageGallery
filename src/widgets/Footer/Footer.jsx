import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <div className={styles.footer__grid}>
          <div className={styles.footer__column}>
            <h3 className={styles.footer__title}>ImageGallery</h3>
            <p className={styles.footer__text}>
              Лучшая онлайн-галерея изображений с возможностью поиска 
              и фильтрации.
            </p>
          </div>
          
          <div className={styles.footer__col}>
            <h3 className={styles.footer__title}>Контакты</h3>
            <ul className={styles.footer__links}>
              <li className={styles.footer__link_item}>
                <span className={styles.footer__link}>
                  Contact@imagegallery.com
                </span>
              </li>
              <li className={styles.footer__link_item}>
                <span className={styles.footer__link}>
                  +7 (999) 567-85-62
                </span>
              </li>
              <li className={styles.footer__link_item}>
                <span className={styles.footer__link}>
                  Тула, ул. Наверное, 324
                </span>
              </li>
            </ul>
          </div>
          
          <div className={styles.footer__column}>
            <h3 className={styles.footer__title}>Социальные сети</h3>
            <div className={styles.footer__social}>
              <a href="#" className={styles.footer__social_link}>Instagram</a>
              <a href="#" className={styles.footer__social_link}>Telegram</a>
              <a href="#" className={styles.footer__social_link}>VK</a>
              <a href="#" className={styles.footer__social_link}>YouTube</a>
            </div>
          </div>
        </div>
        
        <div className={styles.footer__copyright}>
          <p>© 2024 ImageGallery. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
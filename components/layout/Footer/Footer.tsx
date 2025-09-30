import Container from '@/components/ui/Container';
import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.content}>
          <p className={styles.copyright}>
            © 2025 Impact Store. Made with 💙 by <Link href="https://www.linkedin.com/in/ivan-kachur/" target="_blank">Ivan Kachur</Link>.
          </p>
        </div>
      </Container>
    </footer>
  );
}

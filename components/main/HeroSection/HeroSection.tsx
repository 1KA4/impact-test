'use client';

import { ShoppingBag } from 'lucide-react';
import Container from '@/components/ui/Container';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.content}>
          <div className={styles.contentContainer}>
            <div className={styles.iconContainer}>
              <ShoppingBag />
            </div>

            <h1 className={styles.title}>
              Find Your <span className={styles.titleAccent}>Best</span>
            </h1>

            <p className={styles.description}>
              Discover amazing products from our carefully curated collection.
              Shop with confidence and enjoy fast, reliable delivery.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

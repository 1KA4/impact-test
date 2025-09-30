import { Suspense } from 'react';
import HeroSection from '@/components/main/HeroSection';
import styles from './_styles/HomePage.module.css';
import Container from '@/components/ui/Container';
import CategoryGrid from '@/components/main/CategoryGrid';
import CategoryCardSkeleton from '@/components/ui/CategoryCardSkeleton';

export default function HomePage() {
  return (
    <main className={styles.main}>
      <HeroSection />

      <section className={styles.categoriesSection} aria-labelledby="categories-heading">
        <Container>
          <Suspense fallback={<CategoryCardSkeleton count={4} />}>
            <CategoryGrid />
          </Suspense>
        </Container>
      </section>
    </main>
  );
}

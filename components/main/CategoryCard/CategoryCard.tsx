import { memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/types';
import styles from './CategoryCard.module.css';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

function CategoryCard({ category }: CategoryCardProps) {
  const encodedSlug = encodeURIComponent(category.slug);
  
  return (
    <Link
      href={`/categories/${encodedSlug}`}
      prefetch={true}
      className={styles.link}
    >
      <div className={styles.card}>
        <div className={styles.imageContainer}>
          {category.image ? (
            <Image
              src={category.image}
              alt={category.name}
              fill
              className={styles.image}
              priority={false}
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <div className={styles.imageLetter}>{category.name.charAt(0)}</div>
            </div>
          )}

          <div className={styles.overlay} />

          <div className={styles.content}>
            <h3 className={styles.title}>{category.name}</h3>
            <span className={styles.shopLink}>Shop Now <ArrowRight /></span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default memo(CategoryCard);

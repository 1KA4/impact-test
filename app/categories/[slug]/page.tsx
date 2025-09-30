import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Grid3X3 } from 'lucide-react';
import { categoryApi, productApi } from '@/lib/api';
import styles from './_styles/CategoryPage.module.css';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import ProductGrid from '@/app/categories/[slug]/_components/ProductGrid';
import ProductCardSkeleton from '@/components/ui/ProductCardSkeleton';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  try {
    const categories = await productApi.getCategories();
    
    return categories.map(category => ({
      slug: encodeURIComponent(category),
    }));
  } catch (error) {
    console.error('Failed to generate static params:', error);
    return [];
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  
  const decodedSlug = decodeURIComponent(slug);
  
  const category = await categoryApi.getBySlug(decodedSlug);

  if (!category) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <Link href="/" prefetch={true}>
              <Button variant="ghost" size="sm" className={styles.backButton}>
                <ArrowLeft />
                Back to Home
              </Button>
            </Link>

            <div className={styles.titleSection}>
              <div className={styles.iconContainer}>
                <Grid3X3 />
              </div>
              <div>
                <h1 className={styles.title}>{category.name}</h1>
                <p className={styles.productCount}>
                  {category.productCount}{' '}
                  {category.productCount === 1 ? 'product' : 'products'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <Suspense fallback={<ProductCardSkeleton count={6} />}>
          <ProductGrid categorySlug={decodedSlug} />
        </Suspense>
      </Container>
    </div>
  );
}

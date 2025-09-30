import { categoryApi } from '@/lib/api';
import CategoryCard from '@/components/main/CategoryCard';
import styles from './CategoryGrid.module.css';

export default async function CategoryGrid() {
  const categories = await categoryApi.getAllWithCounts();

  return (
    <div className={styles.categoriesSection}>
      <div className={styles.gridResponsive}>
        {categories.map(category => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  );
}

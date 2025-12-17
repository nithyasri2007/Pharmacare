import styles from './ResponsiveGrid.module.css';

const ResponsiveGrid = ({ children, columns = { sm: 1, md: 2, lg: 3, xl: 4 }, gap = 'md' }) => {
  const gridClass = `${styles.grid} ${styles[`gap-${gap}`]} ${styles[`cols-sm-${columns.sm}`]} ${styles[`cols-md-${columns.md}`]} ${styles[`cols-lg-${columns.lg}`]} ${styles[`cols-xl-${columns.xl}`]}`;
  
  return (
    <div className={gridClass}>
      {children}
    </div>
  );
};

export default ResponsiveGrid;
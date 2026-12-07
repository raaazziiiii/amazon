import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import ProductCard from '../components/ProductCard';
import WinterEditBanner from '../components/WinterEditBanner';

const categories = ['All', 'Men', 'Women', 'Kids', 'Winter'];

const Collection = () => {
  const { products, search, showSearch, addCart } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevent');
  const [rollingCategory, setRollingCategory] = useState('');

  const applyChip = (value) => {
    setRollingCategory(value);
    window.setTimeout(() => setRollingCategory(''), 1800);
    if (value === 'All') {
      setCategory([]);
      setSubCategory([]);
    } else if (value === 'Winter') {
      setCategory([]);
      setSubCategory(['Winterwear']);
    } else {
      setCategory([value]);
      setSubCategory([]);
    }
  };

  const toggleSubCategory = (value) => {
    setSubCategory((current) => current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]);
  };

  const filterProducts = products.filter((item) => {
    const matchesSearch = !showSearch || !search || item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category.length === 0 || category.includes(item.category);
    const matchesSubCategory = subCategory.length === 0 || subCategory.includes(item.subCategory);
    return matchesSearch && matchesCategory && matchesSubCategory;
  });

  if (sortType === 'low-high') filterProducts.sort((a, b) => a.price - b.price);
  else if (sortType === 'high-low') filterProducts.sort((a, b) => b.price - a.price);

  const CategoryChips = ({ inPanel = false }) => (
    <div className={`category-chips ${inPanel ? 'category-chips-panel' : ''}`} aria-label='Filter by category'>
      {categories.map((value) => {
        const active = value === 'All' ? category.length === 0 && subCategory.length === 0
          : value === 'Winter' ? subCategory.includes('Winterwear') : category.includes(value);
        return <button
          key={value}
          type='button'
          onClick={() => { applyChip(value); if (inPanel) setShowFilter(false); }}
          aria-pressed={active}
          className={`category-chip ${active ? 'is-selected' : ''}`}
        >
          <span className={rollingCategory === value ? 'category-chip-label is-spinning' : 'category-chip-label'}>{value}</span>
        </button>;
      })}
    </div>
  );

  return (
    <div className='collection-page-shell'>
      <WinterEditBanner />
      <div className='collection-page flex flex-col gap-4 border-t pt-8 sm:flex-row sm:gap-10 sm:pt-10'>
      <aside className='collection-desktop-filters hidden min-w-60 sm:block'>
        <p className='my-2 flex cursor-pointer items-center gap-2 text-xl' onClick={() => setShowFilter((visible) => !visible)}>FILTERS</p>
        <div className='filter-box mt-6 pl-5 py-3'>
          <p className='filter-title mb-3 text-sm font-medium text-deepgreen'>CATEGORY</p>
          <div className='filter-row flex flex-col gap-2 text-sm font-light text-deepgreen'>
            {['Men', 'Women', 'Kids'].map((value) => <label key={value} className='flex gap-2'>
              <input className='w-3' type='checkbox' checked={category.includes(value)} onChange={() => setCategory((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value])} /> {value}
            </label>)}
          </div>
        </div>
        <div className='filter-box my-5 pl-5 py-3'>
          <p className='filter-title mb-3 text-sm font-medium text-deepgreen'>TYPE</p>
          <div className='filter-row flex flex-col gap-2 text-sm font-light text-deepgreen'>
            {['Topwear', 'Bottomwear', 'Winterwear'].map((value) => <label key={value} className='flex gap-2'>
              <input className='w-3' type='checkbox' checked={subCategory.includes(value)} onChange={() => toggleSubCategory(value)} /> {value === 'Winterwear' ? 'Winter' : value}
            </label>)}
          </div>
        </div>
      </aside>

      <main className='min-w-0 flex-1'>
        <div className='collection-heading-row mb-4 flex items-center justify-between gap-3'>
          <Title text1='ALL' text2='COLLECTION' />
          <select value={sortType} onChange={(event) => setSortType(event.target.value)} aria-label='Sort products' className='rounded border-2 border-butter/30 bg-deepgreen px-2 text-sm text-butter'>
            <option value='relevent'>Sort by: Relevant</option>
            <option value='low-high'>Low to High</option>
            <option value='high-low'>High to Low</option>
          </select>
        </div>

        <div className='collection-mobile-toolbar'>
          <CategoryChips />
          <div className='mt-4 flex items-center justify-between text-sm text-butter/80'>
            <span>{filterProducts.length} items</span>
            <button type='button' className='collection-filter-trigger' onClick={() => setShowFilter(true)} aria-expanded={showFilter}>
              <svg viewBox='0 0 24 24' className='h-4 w-4' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'><path d='M4 6h16M4 12h16M4 18h16' /><path d='M8 4v4M15 10v4M10 16v4' /></svg> Filters
            </button>
          </div>
        </div>

        <div className='grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
          {filterProducts.map((item) => <ProductCard key={item._id} product={item} onAddToCart={(product, size) => addCart(product._id, size)} />)}
        </div>
      </main>

      {showFilter && <div className='mobile-filter-scrim sm:hidden' onClick={() => setShowFilter(false)}>
        <section className='mobile-filter-panel' role='dialog' aria-modal='true' aria-labelledby='mobile-filter-title' onClick={(event) => event.stopPropagation()}>
          <div className='mb-6 flex items-center justify-between'>
            <h2 id='mobile-filter-title' className='text-xl text-butter'>Filters</h2>
            <button type='button' className='mobile-filter-cancel' onClick={() => setShowFilter(false)}>Cancel</button>
          </div>
          <p className='mb-3 text-xs uppercase tracking-[.18em] text-butter/65'>Shop by category</p>
          <CategoryChips inPanel />
          <div className='mt-7 border-t border-butter/20 pt-5'>
            <p className='mb-3 text-xs uppercase tracking-[.18em] text-butter/65'>Type</p>
            {['Topwear', 'Bottomwear', 'Winterwear'].map((value) => <label key={value} className='mobile-filter-type'>
              <input type='checkbox' checked={subCategory.includes(value)} onChange={() => toggleSubCategory(value)} />
              {value === 'Winterwear' ? 'Winter' : value}
            </label>)}
          </div>
          <button type='button' className='mobile-filter-done mt-7 w-full rounded-full py-3' onClick={() => setShowFilter(false)}>Show {filterProducts.length} items</button>
        </section>
      </div>}
      </div>
    </div>
  );
};

export default Collection;

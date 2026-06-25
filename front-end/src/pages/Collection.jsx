import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/asset';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';



const Collection = () => {

  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevent');

  const toggleCategory = (e) => {
    const value = e.target.value;
    if (category.includes(value)) {
      setCategory(prev => prev.filter(item => item !== value));
    } else {
      setCategory(prev => [...prev, value]);
    }
  }

  const toggleSubCategory = (e) => {
    const value = e.target.value;
    if (subCategory.includes(value)) {
      setSubCategory(prev => prev.filter(item => item !== value));
    } else {
      setSubCategory(prev => [...prev, value]);
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }

    if (sortType === 'low-high') {
      productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-low') {
      productsCopy.sort((a, b) => b.price - a.price);
    }

    setFilterProducts(productsCopy)
  }

  useEffect(() => {
    applyFilter();
  }, [products, category, subCategory, search, showSearch, sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* filter option*/}
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(s => !s)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          <img className={`h-3 sm:hidden transform transition-transform duration-200 ${showFilter ? 'rotate-270' : 'rotate-0'}`} src={assets.dropdown_icon} />
        </p>

        {/* category filter*/}
        <div className={`filter-box pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='filter-title mb-3 text-sm font-medium text-deepgreen'>CATEGORY</p>
          <div className='filter-row flex flex-col gap-2 text-sm font-light text-deepgreen'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Men'} onChange={toggleCategory} /> Men
            </p>

            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Women'} onChange={toggleCategory} /> Women
            </p>

            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Kids'} onChange={toggleCategory} /> Kids
            </p>
          </div>


        </div>

        {/*sub CATEGORY */}
        <div className={`filter-box pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='filter-title mb-3 text-sm font-medium text-deepgreen'>TYPE</p>
          <div className='filter-row flex flex-col gap-2 text-sm font-light text-deepgreen'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Topwear'} onClick={toggleSubCategory} /> Topwear
            </p>

            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Bottomwear'} onClick={toggleSubCategory} /> Bottomwear
            </p>

            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Winterwear'} onClick={toggleSubCategory} /> Winterwear
            </p>
          </div>


        </div>


      </div>


      {/*right side */}
      <div className='flex-1'>
        <div className='flex items-center justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTION'} />
          {/* product sort */}
          <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-butter/30 bg-deepgreen text-butter text-sm px-2 self-center rounded'>
            <option value="relevent">Sort by: Relevant</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
          </select>
        </div>


        {/*map product */}

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item, index) => (
              <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} description={item.description} />
            ))
          }
        </div>


      </div>
    </div>
  )
}

export default Collection

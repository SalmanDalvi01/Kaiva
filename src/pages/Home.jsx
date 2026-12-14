import style from "../styles/Home.module.css";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Categories from "../components/Categories";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProductsByCategory } from "../services/api";
import ProductCard from "../components/ProductCard";
import ErrorState from "../components/ErrorState";
import NotFoundState from "../components/NotFoundState";
import LoadingState from "../components/LoadingState";
import Wishlist from "./Wishlist";

function Home() {

  // States
  const [products, setProducts] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get("page")) || 1);
  const [showAll, setShowAll] = useState(false);



  // Pagination Variables
  const productsPerPage = 4;

  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;


  // Products Fetching
  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const smartphones = await getProductsByCategory("smartphones");
        const laptops = await getProductsByCategory("laptops");
        const tablets = await getProductsByCategory("tablets");
        const accessories = await getProductsByCategory("mobile-accessories");
        
        const allProducts = [
          ...smartphones,
          ...laptops,
          ...tablets,
          ...accessories,
        ];

        setProducts(allProducts);
        setLoading(false);
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    }

    fetchProduct();
  }, []);


  // Search Query
  function handleSubmit(e) {
    e.preventDefault();

    setSearchParams({
      search: searchInput,
      category,
      price,
      sort,
    });
  }

  
  // Quick Card Selection
  function handleCategoryClick(selectedCategory) {
  setSearchParams({
    search: searchTerm,
    category: selectedCategory,
    price,
    sort,
    page: 1,
  });
}


  // Filtering Logic
  const searchTerm = (searchParams.get("search") || "").toLowerCase();
  const category = (searchParams.get("category") || "all").toLowerCase();
  const price = Number(searchParams.get("price")) || 2000;
  const sort = searchParams.get("sort") || "default";


  const filteredProducts = products.filter((product) => {
    return (
      product.title.toLowerCase().includes(searchTerm) &&
      (category === "all" ||
        product.category.toLowerCase().includes(category)) &&
      product.price <= price
    );
  });


  // Sorting Logic
  let SortedProducts = [...filteredProducts];

  if (sort === "lowtohigh") {
    SortedProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "hightolow") {
    SortedProducts.sort((a, b) => b.price - a.price);
  }


  // Pagination Logic
  const currentProducts = SortedProducts.slice(firstIndex , lastIndex);
  const totalPages = Math.ceil(SortedProducts.length / productsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, category, price, sort]);


  // Component Structure
  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState onRetry={() => window.location.reload()}/>
  }


  if (SortedProducts.length === 0) {
  return (
    <NotFoundState
      onClearFilters={() =>
        setSearchParams({
          search: "",
          category: "all",
          price: 2000,
          sort: "default",
          page: 1,
        })
      }
    />
  );
}


  return (
    <>
      <Navbar />
      <Hero />
      <Features />

      <div id="categories">
        <Categories onCategoryClick={handleCategoryClick}/>
      </div>

      <div className={style.productsSection} id="products">
        <div className={style.searchContainer}>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search Products"
              onChange={(e) => setSearchInput(e.target.value)}
            />

            <button type="submit">Search</button>
          </form>
        </div>

        <div className={style.filtersContainer}>
          <select
            onChange={(e) =>
              setSearchParams({
                search: searchTerm,
                category: e.target.value,
                price,
                sort,
              })
            }
          >
            <option value="all">All</option>
            <option value="smartphones">SmartPhones</option>
            <option value="laptops">Laptops</option>
            <option value="tablets">Tablets</option>
            <option value="mobile-accessories">Mobile Accessories</option>
          </select>

          <select onChange={(e) => 
            setSearchParams({
              search: searchTerm,
              category,
              price: e.target.value,
              sort,
            })
          }>
            <option value="all">Price Range</option>
            <option value="500">Under ₹500</option>
            <option value="1000">Under ₹1000</option>
            <option value="1500">Under ₹1500</option>
            <option value="2000">Under ₹2000</option>
          </select>

          <select
            onChange={(e) =>
              setSearchParams({
                search: searchTerm,
                category,
                price,
                sort: e.target.value,
              })
            }
          >
            <option value="lowtohigh">Low To High</option>
            <option value="hightolow">High To Low</option>
          </select>
        </div>

        <div className={style.productsHeader}>
          <h2>Featured Products</h2>
          <p onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Less" : "View All"}
          </p>
        </div>

        <div className={style.productsGrid}>
          {(showAll ? SortedProducts : currentProducts).map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
        </div>


        {
          !showAll && (
            <div className={style.pagination}>
          {
          totalPages > 1 &&
          [...Array(totalPages)].map((_,index) => (
          <button 
          key={index} 
          onClick={() => {
            setCurrentPage(index + 1);
            setSearchParams({
              search: searchTerm,
              category,
              price,
              sort,
              page: index + 1,
            });
          }}
          className={currentPage === index + 1
            ? style.activePage : ""}
          >
            {index + 1}
          </button>
        ))
        }
        </div>

          )
        }
      </div>
      <Footer />

    </>
  );
}

export default Home;

import React, { useEffect , useState} from 'react'
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import WishlistContext from "../context/WishlistContext";
import { getSingleProduct, getProductsByCategory } from "../services/api";
import { useParams } from 'react-router-dom'
import { useContext } from 'react';
import CartContext from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { getDisplayPrice } from "../utils/priceFormatter";
import style from "../styles/ProductDetails.module.css";

function ProductDetails() {

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const {addToCart} = useContext(CartContext);
  const [selectedImage, setSelectedImage] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const {id} = useParams();

  const navigate = useNavigate();
  
  const {wishlistItems,addToWishlist,removeFromWishlist,} = useContext(WishlistContext);

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product?.id);
  

  useEffect(() => {
    async function fetchProduct()
    {
      try
      {
        setLoading(true);
        const data = await getSingleProduct(id);
        setProduct(data);
        setSelectedImage(data.thumbnail);
        setLoading(false);
        setQuantity(1);
      }
      catch(error)
      {
        setError(true)
        setLoading(false);
      }
    }
    
    fetchProduct();
  },[id])



  useEffect(() => {
  async function fetchRelatedProducts() {

    if (!product) return;

    const data = await getProductsByCategory(
      product.category
    );

    const filteredProducts = data.filter((item) => item.id !== product.id);

    setRelatedProducts(filteredProducts);
  }

  fetchRelatedProducts();
}, [product]);



  if(loading)
  {
    return <h1>Loading...</h1>
  }

  if(error)
    {
      return <h1>Something Went Wrong</h1>;
    }

  
  return (
   <>
  <Navbar />

  <div className={style.productDetailsContainer}>

    <div className={style.breadcrumb}>
      <span onClick={() => navigate("/")}>Home</span>
      <span> &gt; </span>
      <span>{product?.category}</span>
      <span> &gt; </span>
      <span>{product?.title}</span>
    </div>

  
    <div className={style.topSection}>
      <div className={style.gallerySection}>

        <div className={style.thumbnailContainer}>

          <img
            src={product?.thumbnail}
            alt={product?.title}
            onClick={() => setSelectedImage(product?.thumbnail)}
          />

          {product?.images?.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={product?.title}
              onClick={() => setSelectedImage(image)}
            />
          ))}

        </div>

        <div className={style.mainImageContainer}>
          <img
            src={selectedImage}
            alt={product?.title}
            className={style.mainImage}
          />
        </div>

      </div>


      <div className={style.productInfo}>

        <h1>{product?.title}</h1>

        <p>{product?.description}</p>

        <div className={style.ratingSection}>
          <span>
            ⭐ {Math.round(product?.rating)}
          </span>

          <span>
            ({product?.reviews?.length} Reviews)
          </span>
        </div>

        <div className={style.priceSection}>
          <h2>₹{getDisplayPrice(product).toLocaleString("en-IN")}</h2>

          <span className={style.oldPrice}>
             ₹{Math.round(getDisplayPrice(product) /
             (1 - product?.discountPercentage / 100)
             ).toLocaleString("en-IN")}
          </span>

          <span className={style.discount}>
            {Math.round(product?.discountPercentage)}% OFF
          </span>
        </div>

        <div className={style.extraInfo}>
          <span>{product?.availabilityStatus}</span>
          <span>Brand: {product?.brand}</span>
        </div>

        <div className={style.quantitySection}>

          <button
            onClick={() =>
              quantity > 1 &&
              setQuantity(quantity - 1)
            }
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            onClick={() =>
              setQuantity(quantity + 1)
            }
          >
            +
          </button>

        </div>

        <div className={style.actionButtons}>

          <button
            onClick={() =>
              addToCart(product, quantity)
            }
          >
            Add To Cart
          </button>

          {
            isWishlisted ? (
              <button
                onClick={() =>
                  removeFromWishlist(product.id)
                }
              >
                Remove Wishlist
              </button>
            ) : (
              <button
                onClick={() =>
                  addToWishlist(product)
                }
              >
                Add To Wishlist
              </button>
            )
          }

        </div>
      </div>
    </div>

<div className={style.infoCards}>

  <div className={style.infoCard}>
    <div className={style.infoCardHeader}>
      <i className={`fa-solid fa-truck ${style.infoIcon}`}></i>
      <h4>Shipping Information</h4>
    </div>
    <p>{product?.shippingInformation}</p>
  </div>

  <div className={style.infoCard}>
    <div className={style.infoCardHeader}>
      <i className={`fa-solid fa-shield-halved ${style.infoIcon}`}></i>
      <h4>Warranty</h4>
    </div>
    <p>{product?.warrantyInformation}</p>
  </div>

  <div className={style.infoCard}>
    <div className={style.infoCardHeader}>
      <i className={`fa-solid fa-rotate-left ${style.infoIcon}`}></i>
      <h4>Return Policy</h4>
    </div>
    <p>{product?.returnPolicy}</p>
  </div>

</div>


    <div className={style.descriptionSection}>

      <h2>Overview</h2>

      <div className={style.descriptionContent}>

        <div className={style.descriptionText}>

          <p>{product?.description}</p>

          <ul>
            <li>Brand: {product?.brand}</li>
            <li>Stock Available: {product?.stock}</li>
            <li>SKU: {product?.sku}</li>
            <li>Minimum Order: {product?.minimumOrderQuantity}</li>
          </ul>

        </div>

        <div className={style.descriptionImage}>
          <img
            src={product?.thumbnail}
            alt={product?.title}
          />
        </div>
      </div>
    </div>


    <div className={style.reviewSection}>

      <h2>Customer Reviews</h2>

      <div className={style.reviewContainer}>

        {product?.reviews?.map((review, index) => (
          <div
            key={index}
            className={style.reviewCard}
          >

            <div className={style.reviewHeader}>
              👤
              <h4>{review.reviewerName}</h4>
            </div>

            <div>
              {"⭐".repeat(review.rating)}
            </div>

            <p>{review.comment}</p>

            <small>
              {new Date(
                review.date
              ).toLocaleDateString()}
            </small>

          </div>
        ))}

      </div>

    </div>


    <div className={style.relatedSection}>

      <div className={style.relatedHeader}>

        <h2>Related Products</h2>

      </div>

      <div className={style.relatedProductsGrid}>
        {relatedProducts.slice(0, 4).map((item) => (
          <ProductCard
          key={item.id}
          product={item}
      />
    ))}
    </div>

    </div>

  </div>
</>
  )
}

export default ProductDetails

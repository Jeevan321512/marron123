import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "../styles/productList.css";

const ProductList = () => {
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;

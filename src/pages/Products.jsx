import React, { useState, useEffect } from "react";
import { getAllProducts } from "../store/reducer/productSlice";
import { useSelector, useDispatch } from "react-redux";
import myAPI from "../api/main";

function Products() {
  const dispatch = useDispatch();
  // use State implementation
  // const [products, setProducts] = useState([]);

  // use Effect
  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  const products = useSelector((state) => state.productsReducer);
  console.log(products);

  return (
    <div>
      {products.map((eachProduct) => {
        return (
          <div key={eachProduct._id}>
            <p>{eachProduct.product_name}</p>
            <h2>{eachProduct.price}</h2>
          </div>
        );
      })}
    </div>
  );
}

export default Products;

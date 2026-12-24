import { useState, useEffect } from "react";

const Products = () => {
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("https://dummyjson.com/products", {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data = await res.json();
        setTotal(Number(data.total) || 0);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
    return () => controller.abort();
  }, []);

  if (loading) return <h1>Loading products...</h1>;
  if (error) return <h1>Failed to load products: {error}</h1>;

  return <h1>Total {total} Products Found</h1>;
};

export default Products;

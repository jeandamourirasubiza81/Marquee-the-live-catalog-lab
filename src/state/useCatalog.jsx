/*import { useState } from "react";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  return { products, setProducts, error, setError };
}*/

import { useState, useEffect } from "react";
import { loadCatalog } from "./loadCatalog";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getCatalog() {
      try {
        const data = await loadCatalog();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      }
    }

    getCatalog();
  }, []);

  return { products, setProducts, error, setError };
}

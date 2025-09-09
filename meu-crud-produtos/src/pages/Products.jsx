import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import ProductTable from "../components/ProductTable";

export default function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const loadProducts = async () => {
    try {
      const res = await api.get("/products");
      console.log("Produtos recebidos:", res.data); // 👈 debug
      setProducts(res.data);
    } catch (err) {
      console.error("Erro ao carregar produtos:", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const deleteProduct = async (id) => {
    if (window.confirm("Deseja deletar este produto?")) {
      await api.delete(`/products/${id}`);
      loadProducts();
    }
  };

  return (
    <div className="container mt-4">
      <h2>Produtos</h2>
      <Button className="mb-3" onClick={() => navigate("/products/new")}>
        Novo Produto
      </Button>

      {/* Passando os produtos e a função delete */}
      <ProductTable products={products} onDelete={deleteProduct} />
    </div>
  );
}

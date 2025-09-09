import React, { useEffect, useState } from "react";
import api from "../services/api";
import $ from "jquery";
import "datatables.net";
import { Button } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import ProductTable from "../components/ProductTable";

export default function Products() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    const loadProducts = async () => {
        const res = await api.get("/products");
        setProducts(res.data);
    
        if ($.fn.dataTable.isDataTable("#productsTable")) {
            $("#productsTable").DataTable().destroy();
        }
        $("#productsTable").DataTable();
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
        <ProductTable />
    </div>
    );
}

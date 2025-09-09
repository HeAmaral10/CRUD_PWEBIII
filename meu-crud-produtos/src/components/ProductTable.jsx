import React, { useEffect } from "react";
import $ from "jquery";
import "datatables.net";
import { Button } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ProductTable({ products, onDelete }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (products.length > 0) {
      if ($.fn.dataTable.isDataTable("#productsTable")) {
        $("#productsTable").DataTable().destroy();
      }
      $("#productsTable").DataTable();
    }
  }, [products]);

  return (
    <div className="mt-4">
      <table id="productsTable" className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Ativo</th>
            <th>Criado em</th>
            <th>Atualizado em</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nome}</td>
              <td>R$ {p.preco.toFixed(2)}</td>
              <td>{p.ativo ? "Sim" : "Não"}</td>
              <td>{p.data_criacao}</td>
              <td>{p.data_atualizacao}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => navigate(`/products/edit/${p.id}`)}
                >
                  <FaEdit />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(p.id)}
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {products.length === 0 && <p className="text-muted">Nenhum produto encontrado.</p>}
    </div>
  );
}

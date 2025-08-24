import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import * as S from "./styles"; // Importa os styled-components

const getItens = () => JSON.parse(localStorage.getItem("itens") || "[]");
const setItens = (itens) => localStorage.setItem("itens", JSON.stringify(itens));

const ItemForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nome, setNome] = useState("");

  useEffect(() => {
    if (id) {
      const itens = getItens();
      const item = itens.find((i) => i.id === Number(id));
      if (item) setNome(item.nome);
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const itens = getItens();
    if (id) {
      // Editar
      const novos = itens.map((item) =>
        item.id === Number(id) ? { ...item, nome } : item
      );
      setItens(novos);
    } else {
      // Cadastrar
      itens.push({ id: Date.now(), nome });
      setItens(itens);
    }
    navigate("/");
  };

  return (
    <S.Container>
      <S.Form onSubmit={handleSubmit}>
        <S.Title>{id ? "Editar Item" : "Cadastrar Item"}</S.Title>
        <S.Input
          placeholder="Nome do item"
          value={nome}
          onChange={e => setNome(e.target.value)}
          required
        />
        <Button Text={id ? "Salvar" : "Cadastrar"} />
        <Button Text="Cancelar" onClick={() => navigate("/")} Type="button" />
      </S.Form>
    </S.Container>
  );
};

export default ItemForm;
// src/pages/Home/index.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import useAuth from "../../hooks/useAuth";
import * as C from "./styles"; // <<— importa aqui

const STORAGE_KEY = "itens";
const getItens = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
const setItens = (itens) => localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));

export default function Home() {
  const navigate = useNavigate();
  const { signout } = useAuth();
  const [itens, setItensState] = useState([]);

  useEffect(() => { setItensState(getItens()); }, []);

  const handleDelete = (id) => {
    const novinhos = itens.filter((i) => i.id !== id);
    setItens(novinhos);
    setItensState(novinhos);
  };

  const handleLogout = () => {
    signout?.();
    navigate("/");
  };

  return (
    <C.Container>
      <C.Shell>
        <C.Hero>
          <h1>Inventário</h1>
          <C.Subtitle>Gerencie seus itens de forma simples e rápida.</C.Subtitle>
          <C.Actions>
            <Button Text="➕ Novo Item" onClick={() => navigate("/home/novo")} />
            <Button Text="Sair" variant="ghost" onClick={handleLogout} />
          </C.Actions>
        </C.Hero>

        <C.Card>
          <C.CardHeader>
            <h2>Lista de Itens</h2>
            <Button Text="Adicionar" onClick={() => navigate("/home/novo")} />
          </C.CardHeader>

          {itens.length === 0 ? (
            <C.Empty>
              <div className="icon">🗒️</div>
              <h3>Nenhum item cadastrado</h3>
              <p>Comece criando um item novo.</p>
              <Button Text="Criar primeiro item" full onClick={() => navigate("/home/novo")} />
            </C.Empty>
          ) : (
            <C.List>
              {itens.map((item) => (
                <C.Row key={item.id}>
                  <C.RowLeft>
                    <C.ItemTitle>{item.nome}</C.ItemTitle>
                    {item.descricao && <C.ItemDesc>{item.descricao}</C.ItemDesc>}
                  </C.RowLeft>

                  <C.RowRight>
                    {typeof item.qtd !== "undefined" && <C.Badge>Qtd: {item.qtd}</C.Badge>}
                    <C.RowActions>
                      <Button
                        Text="Editar"
                        variant="ghost"
                        onClick={() => navigate(`/home/editar/${item.id}`)}
                      />
                      <Button
                        Text="Deletar"
                        variant="danger"
                        onClick={() => handleDelete(item.id)}
                      />
                    </C.RowActions>
                  </C.RowRight>
                </C.Row>
              ))}
            </C.List>
          )}
        </C.Card>
      </C.Shell>
    </C.Container>
  );
}

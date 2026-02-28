import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const StockContext = createContext(null);

export function StockProvider({ children }) {
  const [products, setProducts] = useState([
    { id: 1, nome: "Notebook", quantidade: 10 },
  ]);

  const [movements, setMovements] = useState([]);

  //  Carregar dados ao iniciar
  useEffect(() => {
    async function loadData() {
      try {
        const storedProducts = await AsyncStorage.getItem("@stock_products");
        const storedMovements = await AsyncStorage.getItem("@stock_movements");

        if (storedProducts) {
          setProducts(JSON.parse(storedProducts));
        }

        if (storedMovements) {
          setMovements(JSON.parse(storedMovements));
        }
      } catch (error) {
        console.log("Erro ao carregar dados:", error);
      }
    }

    loadData();
  }, []);

  //  Salvar sempre que mudar
  useEffect(() => {
    async function saveData() {
      try {
        await AsyncStorage.setItem(
          "@stock_products",
          JSON.stringify(products)
        );

        await AsyncStorage.setItem(
          "@stock_movements",
          JSON.stringify(movements)
        );
      } catch (error) {
        console.log("Erro ao salvar dados:", error);
      }
    }

    saveData();
  }, [products, movements]);

  function addProduct(novoProduto) {
    const existe = products.find(p => p.id === novoProduto.id);

    if (existe) {
      return "Já existe um produto com esse ID";
    }

    setProducts(prev => [...prev, novoProduto]);
  }

  function addMovement(mov) {
    const product = products.find(p => p.id === mov.idproduct);

    if (!product) {
      return "Produto não encontrado";
    }

    if (mov.tipo === "saida" && product.quantidade < mov.quantidade) {
      return "Quantidade insuficiente em estoque";
    }

    const updatedProducts = products.map(p => {
      if (p.id === mov.idproduct) {
        return {
          ...p,
          quantidade:
            mov.tipo === "entrada"
              ? p.quantidade + mov.quantidade
              : p.quantidade - mov.quantidade,
        };
      }
      return p;
    });

    setProducts(updatedProducts);
    setMovements(prev => [...prev, mov]);
  }

  return (
    <StockContext.Provider
      value={{
        products,
        movements,
        addProduct,
        addMovement,
      }}
    >
      {children}
    </StockContext.Provider>
  );
}

export function useStock() {
  return useContext(StockContext);
}
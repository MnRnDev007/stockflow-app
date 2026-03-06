/*Lista de produtos */

import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useStock } from "../src/context/StockContext";
import { useState } from "react";
import { router } from "expo-router";

export default function Product() {
  const { addProduct } = useStock();

  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");

  function handleSave() {
    const resposta = addProduct({
      id: Math.random(),
      nome,
      quantidade: Number(quantidade),
    });

    if (resposta) {
      alert(resposta);
      return;
    }

    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Produto</Text>

      <TextInput
        placeholder="Nome do produto"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="Quantidade inicial"
        style={styles.input}
        keyboardType="numeric"
        value={quantidade}
        onChangeText={setQuantidade}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvar Produto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20},
  title:{fontSize:22,fontWeight:"bold",marginBottom:20},
  input:{
    borderWidth:1,
    borderColor:"#ccc",
    padding:12,
    borderRadius:8,
    marginBottom:15
  },
  button:{
    backgroundColor:"#2563EB",
    padding:15,
    borderRadius:10,
    alignItems:"center"
  },
  buttonText:{color:"#fff",fontWeight:"bold"}
});
/* Dashboard */

import { View, Text, FlatList, Alert, TouchableOpacity, StyleSheet} from "react-native";
import { useStock } from "../src/context/StockContext";

export default function Dashboard() {
    const { products, addProduct, addMovement } = useStock();

    function handleAddProduct() {
        const resposta = addProduct({
            id: Math.random(),
            nome: "Produto Exemplo",
            quantidade: 5,
        });
        
        if (resposta) {
            console.log("Erro", resposta);
        }
    }       
    function handleEntrada(id) {
        const resposta = addMovement({
            idproduct: id,
            tipo: "entrada",
            quantidade: 1,
            date: new Date(),
        });
    }

    function handleSaida(id) {
        const resposta = addMovement({
            idproduct: id,
            tipo: "saida",
            quantidade: 1,
            date: new Date(),
        });
       
        if (resposta) {
            Alert.alert("Erro", resposta);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}> StockFlow </Text>
            <Text style={styles.subtitle}>Controle simples de estoque</Text>

            <TouchableOpacity style={styles.addButton} onPress={handleAddProduct}>
                <Text style={styles.addButtonText}> Adicionar Produto Teste </Text>
            </TouchableOpacity>

            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.productName}>{item.nome}</Text>
                        <Text style={styles.quantity}>
                            Estoque: {item.quantidade}
                        </Text>
                        <View style={styles.actions}>
                            <TouchableOpacity
                                style={styles.entradaButton}
                                onPress={() => handleEntrada(item.id)}
                            >
                            <Text style={styles.buttonText}> Entrada </Text>
                            </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.saidaButton}
                            onPress={() => handleSaida(item.id)}
                        >
                        <Text style={styles.saidaText}> Saída </Text>
                    </TouchableOpacity>
                </View>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.empty}>
                        Nenhum produto cadastrado.
                    </Text>
                }
        />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3F4F6",
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#111827",
    },
    subtitle: {
        fontSize: 16,
        color: "#6B7280",
        marginBottom: 20,
    },
    addButton: {    
        backgroundColor: "#2563EB",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        alignItems: "center",
    },
    addButtonText: {
        color: "#fff",
        fontWeight: "bold",
    },
    card: {
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    productName: {
        fontSize: 18,
        fontWeight: "bold",
    },
    quantity: {
        marginTop: 5,
        marginBottom: 10,
        color: "#4B5563",
    },
    actions: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    entradaButton: {
        backgroundColor: "#16A34A",
        padding: 10,
        borderRadius: 8,
        flex: 1,
        marginRight: 5,
        alignItems: "center",
    },

    saidaButton: {
        backgroundColor: "#DC2626",
        padding: 10,
        borderRadius: 8,
        flex: 1,
        marginLeft: 5,
        alignItems: "center",
    },

    buttonText: {
        color: "#fff",
        fontWeight: "bold",
    },
    empty: {
        textAlign: "center",
        marginTop: 50,
        color: "#9CA3AF",
    },
    saidaButton: {
        backgroundColor: "#DC2626",
        padding: 10,
        borderRadius: 8,
        alignItems: "center",
    },
    saidaText: {
        color: "#fff",
        fontWeight: "bold",
    },
});
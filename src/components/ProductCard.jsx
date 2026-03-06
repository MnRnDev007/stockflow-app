import { View, Text } from 'react-native';

export default function ProductCard({ product }) {
    return (
        <View   
        style={{
            padding: 15,
            backgroundColor: "#fff",
            borderRadius: 10,
            marginBottom: 10,
        }}
        >
        <Text style={{ fontSize: 18, fontWeight:"bold" }}>
            {product.nome}
        </Text>
        <Text>
            Estoque: {product.quantidade}
        </Text>
    </View>
    );
}
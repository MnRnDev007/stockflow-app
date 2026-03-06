/* Movimentações de Estoque */

import { View, Text, FlatList } from "react-native";
import { useStock } from "../src/context/StockContext";

export default function Movements() {
  const { movements } = useStock();

  return (
    <View style={{flex:1,padding:20}}>
      <Text style={{fontSize:22,fontWeight:"bold"}}>   Movimentações     </Text>

      <FlatList
        data={movements}
        keyExtractor={(item,index)=>index.toString()}
        renderItem={({item})=>(
          <View style={{padding:10,borderBottomWidth:1}}>
            <Text>{item.tipo}</Text>
            <Text>{item.quantidade}</Text>
          </View>
        )}
      />
    </View>
  );
}
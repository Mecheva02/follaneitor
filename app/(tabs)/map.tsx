import { Text, View } from "react-native";
import Screen from "../../components/Screen";

export default function MapScreen() {
  return (
    <Screen>
      <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 12 }}>
        Mapa
      </Text>

      <View
        style={{
          flex: 1,
          borderRadius: 16,
          backgroundColor: "#e5e7eb",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Aquí irá el mapa con ubicaciones</Text>
      </View>
    </Screen>
  );
}
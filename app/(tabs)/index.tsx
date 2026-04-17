import { Text, View } from "react-native";
import Screen from "../../components/Screen";

export default function FeedScreen() {
  return (
    <Screen>
      <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 8 }}>
        Feed
      </Text>
      <Text style={{ fontSize: 16, color: "#666" }}>
        Aquí irán las publicaciones del grupo seleccionado.
      </Text>

      <View
        style={{
          marginTop: 20,
          padding: 16,
          borderRadius: 16,
          backgroundColor: "#f3f4f6",
        }}
      >
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          Aún no hay publicaciones
        </Text>
        <Text style={{ color: "#666" }}>
          Invita amigos o crea una entrada nueva desde el botón +
        </Text>
      </View>
    </Screen>
  );
}
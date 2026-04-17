import { Text, View } from "react-native";
import Screen from "../../components/Screen";

export default function RankingScreen() {
  return (
    <Screen>
      <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 12 }}>
        Ranking
      </Text>

      <View
        style={{
          padding: 16,
          borderRadius: 16,
          backgroundColor: "#f3f4f6",
          marginBottom: 12,
        }}
      >
        <Text style={{ fontWeight: "700" }}>Grupo actual: Los de siempre</Text>
        <Text style={{ color: "#666", marginTop: 4 }}>
          Aquí verás la clasificación del grupo.
        </Text>
      </View>

      <View
        style={{
          padding: 16,
          borderRadius: 16,
          backgroundColor: "#f9fafb",
          gap: 8,
        }}
      >
        <Text>1. Miguel — 24 pts</Text>
        <Text>2. Pablo — 18 pts</Text>
        <Text>3. Javi — 12 pts</Text>
      </View>
    </Screen>
  );
}
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import Screen from "../../components/Screen";
import { supabase } from "../../lib/supabase";

const TEST_USER_ID = "11111111-1111-1111-1111-111111111111";

type PrivateEntry = {
  id: string;
  person_name: string;
  interaction_type: string;
  score: number;
  review: string | null;
  location_name: string | null;
  happened_at: string;
};

export default function ProfileScreen() {
  const [status, setStatus] = useState("Cargando entradas...");
  const [entries, setEntries] = useState<PrivateEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEntries = async () => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from("private_entries")
        .select(
          "id, person_name, interaction_type, score, review, location_name, happened_at"
        )
        .eq("user_id", TEST_USER_ID)
        .order("created_at", { ascending: false });

      if (error) {
        setStatus(`Error: ${error.message}`);
        setEntries([]);
        return;
      }

      setEntries(data ?? []);
      setStatus("Supabase conectado correctamente");
    } catch (e: any) {
      setStatus(`Fallo inesperado: ${e.message}`);
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  return (
    <Screen>
      <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 12 }}>
        Perfil
      </Text>

      <View
        style={{
          padding: 16,
          borderRadius: 16,
          backgroundColor: "#f3f4f6",
          marginBottom: 12,
        }}
      >
        <Text style={{ fontWeight: "700", fontSize: 18 }}>
          Estado Supabase
        </Text>
        <Text style={{ color: "#666", marginTop: 8 }}>{status}</Text>
      </View>

      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        Mis entradas privadas
      </Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : entries.length === 0 ? (
        <View
          style={{
            padding: 16,
            borderRadius: 16,
            backgroundColor: "#f9fafb",
          }}
        >
          <Text style={{ color: "#666" }}>No hay entradas todavía.</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {entries.map((entry) => (
            <View
              key={entry.id}
              style={{
                padding: 16,
                borderRadius: 16,
                backgroundColor: "#f9fafb",
                marginBottom: 12,
              }}
            >
              <Text style={{ fontWeight: "700", fontSize: 18 }}>
                {entry.person_name}
              </Text>

              <Text style={{ color: "#666", marginTop: 4 }}>
                Tipo: {entry.interaction_type}
              </Text>

              <Text style={{ color: "#666", marginTop: 4 }}>
                Puntuación: {entry.score}
              </Text>

              {entry.location_name ? (
                <Text style={{ color: "#666", marginTop: 4 }}>
                  Ubicación: {entry.location_name}
                </Text>
              ) : null}

              {entry.review ? (
                <Text style={{ marginTop: 8 }}>{entry.review}</Text>
              ) : null}
            </View>
          ))}
        </ScrollView>
      )}
    </Screen>
  );
}
import { useState } from "react";
import {
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    TouchableWithoutFeedback
} from "react-native";
import Screen from "../../components/Screen";
import { supabase } from "../../lib/supabase";

const TEST_USER_ID = "11111111-1111-1111-1111-111111111111";

export default function CreateScreen() {
  const [personName, setPersonName] = useState("");
  const [interactionType, setInteractionType] = useState("");
  const [score, setScore] = useState("");
  const [review, setReview] = useState("");
  const [locationName, setLocationName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    Keyboard.dismiss();

    if (!personName.trim()) {
      Alert.alert("Error", "Introduce un nombre");
      return;
    }

    if (!interactionType.trim()) {
      Alert.alert("Error", "Introduce un tipo de interacción");
      return;
    }

    setLoading(true);

    try {
      const parsedScore = score.trim() ? Number(score) : 0;

      if (Number.isNaN(parsedScore)) {
        Alert.alert("Error", "La puntuación debe ser un número");
        setLoading(false);
        return;
      }

      const { error } = await supabase.from("private_entries").insert({
        user_id: TEST_USER_ID,
        person_name: personName.trim(),
        interaction_type: interactionType.trim(),
        score: parsedScore,
        review: review.trim() || null,
        location_name: locationName.trim() || null,
      });

      if (error) {
        Alert.alert("Error al guardar", error.message);
        setLoading(false);
        return;
      }

      Alert.alert("Perfecto", "Entrada guardada correctamente");
      setPersonName("");
      setInteractionType("");
      setScore("");
      setReview("");
      setLocationName("");
    } catch (e: any) {
      Alert.alert("Error inesperado", e.message ?? "Ha ocurrido un error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 12 }}>
              Nueva entrada privada
            </Text>

            <Text style={{ marginBottom: 6 }}>Nombre</Text>
            <TextInput
              value={personName}
              onChangeText={setPersonName}
              placeholder="Ej: Laura"
              returnKeyType="next"
              style={{
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 12,
                padding: 12,
                marginBottom: 12,
              }}
            />

            <Text style={{ marginBottom: 6 }}>Tipo</Text>
            <TextInput
              value={interactionType}
              onChangeText={setInteractionType}
              placeholder="Ej: Lío / cita / coito"
              returnKeyType="next"
              style={{
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 12,
                padding: 12,
                marginBottom: 12,
              }}
            />

            <Text style={{ marginBottom: 6 }}>Puntuación</Text>
            <TextInput
              value={score}
              onChangeText={setScore}
              placeholder="Ej: 5"
              keyboardType="numeric"
              returnKeyType="next"
              style={{
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 12,
                padding: 12,
                marginBottom: 12,
              }}
            />

            <Text style={{ marginBottom: 6 }}>Ubicación</Text>
            <TextInput
              value={locationName}
              onChangeText={setLocationName}
              placeholder="Ej: Santander"
              returnKeyType="next"
              style={{
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 12,
                padding: 12,
                marginBottom: 12,
              }}
            />

            <Text style={{ marginBottom: 6 }}>Review</Text>
            <TextInput
              value={review}
              onChangeText={setReview}
              placeholder="Escribe algo..."
              multiline
              style={{
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 12,
                padding: 12,
                height: 120,
                textAlignVertical: "top",
                marginBottom: 16,
              }}
            />

            <Pressable
              onPress={handleSave}
              disabled={loading}
              style={{
                backgroundColor: loading ? "#6b7280" : "#111827",
                padding: 14,
                borderRadius: 12,
                marginBottom: 24,
              }}
            >
              <Text
                style={{ color: "#fff", textAlign: "center", fontWeight: "700" }}
              >
                {loading ? "Guardando..." : "Guardar"}
              </Text>
            </Pressable>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Screen>
  );
}
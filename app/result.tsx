import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Result() {
  const { score } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0f172a",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <View
        style={{
          width: "100%",
          backgroundColor: "#1e293b",
          padding: 30,
          borderRadius: 20,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: "#94a3b8",
            marginBottom: 10,
          }}
        >
          Your Score
        </Text>

        <Text
          style={{
            fontSize: 48,
            fontWeight: "bold",
            color: "#22c55e", // green highlight
            marginBottom: 10,
          }}
        >
          {score}
        </Text>

        <Text
          style={{
            fontSize: 16,
            color: "#e2e8f0",
            marginBottom: 20,
          }}
        >
          {Number(score) > 15
            ? "Excellent 🎉"
            : Number(score) > 8
              ? "Good Job 👍"
              : "Keep Practicing 💪"}
        </Text>

        <Pressable
          onPress={() => router.replace("/")}
          style={{
            backgroundColor: "#3b82f6",
            paddingVertical: 14,
            paddingHorizontal: 30,
            borderRadius: 12,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Play Again
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

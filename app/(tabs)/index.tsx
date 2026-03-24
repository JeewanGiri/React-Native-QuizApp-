import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Home() {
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
            fontSize: 28,
            fontWeight: "bold",
            color: "#f1f5f9",
            marginBottom: 10,
          }}
        >
          Quiz App
        </Text>

        <Text
          style={{
            fontSize: 14,
            color: "#94a3b8",
            marginBottom: 30,
            textAlign: "center",
          }}
        >
          Test your knowledge of Nepal Geography 🇳🇵
        </Text>

        <Pressable
          onPress={() => router.push("/quiz")}
          style={{
            backgroundColor: "#22c55e",
            paddingVertical: 14,
            paddingHorizontal: 40,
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
            Start Quiz
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

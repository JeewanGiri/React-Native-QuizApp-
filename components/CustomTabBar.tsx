import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

export default function CustomTabBar({ state, descriptors, navigation }: any) {
  return (
    <View
      style={{
        position: "absolute",
        bottom: 20,
        left: 20,
        right: 20,
      }}
    >
      <HStack className="bg-gray-900 rounded-2xl px-4 py-3 justify-around items-center shadow-lg">
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;

          const onPress = () => {
            navigation.navigate(route.name);
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              className={`items-center px-4 py-2 rounded-xl ${
                isFocused ? "bg-indigo-500" : ""
              }`}
            >
              <Ionicons
                name={isFocused ? "home" : "home-outline"}
                size={20}
                color={isFocused ? "white" : "#94a3b8"}
              />
              <Text
                className={`text-xs mt-1 ${
                  isFocused ? "text-white" : "text-gray-400"
                }`}
              >
                {route.name}
              </Text>
            </Pressable>
          );
        })}
      </HStack>
    </View>
  );
}

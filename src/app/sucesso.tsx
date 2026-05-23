import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function Sucesso() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 60 }}>
        🚀
      </Text>

      <Text
        style={{
          fontSize: 25,
          marginTop: 20,
        }}
      >
        Seu DevCard ficou pronto
      </Text>

      <TouchableOpacity
        onPress={() => router.replace("/")}
        style={{
          backgroundColor: "#111827",
          padding: 15,
          borderRadius: 10,
          marginTop: 20,
          width: "100%",
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
          }}
        >
          Criar outro
        </Text>
      </TouchableOpacity>
    </View>
  );
}
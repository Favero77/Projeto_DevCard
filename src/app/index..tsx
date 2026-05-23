import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 35,
          fontWeight: "bold",
        }}
      >
        DevCard
      </Text>

      <Text
        style={{
          marginTop: 10,
          textAlign: "center",
        }}
      >
        Monte seu perfil dev rapidinho
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/cadastro")}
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
          Criar cartão
        </Text>
      </TouchableOpacity>
    </View>
  );
}
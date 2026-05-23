import { View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function Preview() {
  const { nome, profissao, tech, experiencia, corCard } =
    useLocalSearchParams();

  let cor = "#1e293b";

  if (corCard == "verde") {
    cor = "#166534";
  }

  if (corCard == "vermelho") {
    cor = "#991b1b";
  }

  let nivel = "Iniciante";

  if (Number(experiencia) >= 2) {
    nivel = "Intermediário";
  }

  if (Number(experiencia) >= 5) {
    nivel = "Avançado";
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
      }}
    >
      <View
        style={{
          backgroundColor: cor,
          borderRadius: 20,
          padding: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 70,
              height: 70,
              borderRadius: 35,
              backgroundColor: "white",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 30 }}>
              {String(nome).charAt(0)}
            </Text>
          </View>

          <View style={{ marginLeft: 15 }}>
            <Text
              style={{
                color: "white",
                fontSize: 24,
                fontWeight: "bold",
              }}
            >
              {nome}
            </Text>

            <Text style={{ color: "white" }}>
              {profissao}
            </Text>
          </View>
        </View>

        <Text
          style={{
            color: "white",
            marginTop: 20,
          }}
        >
          Curte programar com {tech}
        </Text>

        <View
          style={{
            backgroundColor: "white",
            padding: 10,
            borderRadius: 10,
            marginTop: 15,
            alignSelf: "flex-start",
          }}
        >
          <Text>{nivel}</Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => router.back()}
        style={{
          backgroundColor: "#111827",
          padding: 15,
          borderRadius: 10,
          marginTop: 20,
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
          }}
        >
          Editar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace("/sucesso")}
        style={{
          backgroundColor: "#166534",
          padding: 15,
          borderRadius: 10,
          marginTop: 10,
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
          }}
        >
          Finalizar
        </Text>
      </TouchableOpacity>
    </View>
  );
}
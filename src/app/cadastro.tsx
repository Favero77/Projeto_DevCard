import {
  Text,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function CadastroScreen() {
  const router = useRouter();

  const [nomeDev, setNomeDev] = useState("");
  const [profissao, setProfissao] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [experiencia, setExperiencia] = useState("");
  const [tech, setTech] = useState("");
  const [corCard, setCorCard] = useState("");

  const [erroNome, setErroNome] = useState("");
  const [erroProfissao, setErroProfissao] = useState("");
  const [erroExperiencia, setErroExperiencia] = useState("");
  const [erroTech, setErroTech] = useState("");
  const [erroCor, setErroCor] = useState("");

  function validar() {
    let pode = true;

    if (nomeDev.length < 3) {
      setErroNome("Digite pelo menos 3 letras");
      pode = false;
    } else {
      setErroNome("");
    }

    if (profissao.length < 2) {
      setErroProfissao("Digite sua profissão");
      pode = false;
    } else {
      setErroProfissao("");
    }

    if (Number(experiencia) < 1) {
      setErroExperiencia("Coloque sua experiência");
      pode = false;
    } else {
      setErroExperiencia("");
    }

    if (tech.length < 2) {
      setErroTech("Digite uma tecnologia");
      pode = false;
    } else {
      setErroTech("");
    }

    if (corCard == "") {
      setErroCor("Escolha uma cor");
      pode = false;
    } else {
      setErroCor("");
    }

    if (pode) {
      router.push({
        pathname: "/preview",
        params: {
          nome: nomeDev,
          profissao: profissao,
          empresa: empresa,
          experiencia: experiencia,
          tech: tech,
          corCard: corCard,
        },
      });
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }}>
        <View style={styles.container}>
          <Text style={styles.titulo}>Cadastro</Text>

          <Text style={styles.subtitulo}>
            Preencha seus dados de dev
          </Text>

          <TextInput
            placeholder="Seu nome"
            value={nomeDev}
            onChangeText={setNomeDev}
            style={styles.input}
          />

          {!!erroNome && (
            <Text style={styles.erro}>
              {erroNome}
            </Text>
          )}

          <TextInput
            placeholder="Sua profissão"
            value={profissao}
            onChangeText={setProfissao}
            style={styles.input}
          />

          {!!erroProfissao && (
            <Text style={styles.erro}>
              {erroProfissao}
            </Text>
          )}

          <TextInput
            placeholder="Empresa"
            value={empresa}
            onChangeText={setEmpresa}
            style={styles.input}
          />

          <TextInput
            placeholder="Anos de experiência"
            keyboardType="numeric"
            value={experiencia}
            onChangeText={setExperiencia}
            style={styles.input}
          />

          {!!erroExperiencia && (
            <Text style={styles.erro}>
              {erroExperiencia}
            </Text>
          )}

          <TextInput
            placeholder="Tecnologia favorita"
            value={tech}
            onChangeText={setTech}
            style={styles.input}
          />

          {!!erroTech && (
            <Text style={styles.erro}>
              {erroTech}
            </Text>
          )}

          <Text style={{ marginTop: 10 }}>
            Escolha uma cor
          </Text>

          <View style={styles.cores}>
            <TouchableOpacity
              onPress={() => setCorCard("#1e293b")}
              style={{
                backgroundColor: "#1e293b",
                width: 50,
                height: 50,
                borderRadius: 10,
              }}
            />

            <TouchableOpacity
              onPress={() => setCorCard("#166534")}
              style={{
                backgroundColor: "#166534",
                width: 50,
                height: 50,
                borderRadius: 10,
              }}
            />

            <TouchableOpacity
              onPress={() => setCorCard("#991b1b")}
              style={{
                backgroundColor: "#991b1b",
                width: 50,
                height: 50,
                borderRadius: 10,
              }}
            />

            <TouchableOpacity
              onPress={() => setCorCard("#581c87")}
              style={{
                backgroundColor: "#581c87",
                width: 50,
                height: 50,
                borderRadius: 10,
              }}
            />
          </View>

          {!!erroCor && (
            <Text style={styles.erro}>
              {erroCor}
            </Text>
          )}

          <TouchableOpacity
            onPress={validar}
            style={styles.botao}
          >
            <Text style={styles.textoBotao}>
              Gerar cartão
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  titulo: {
    fontSize: 35,
    fontWeight: "bold",
  },

  subtitulo: {
    marginTop: 10,
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  erro: {
    color: "red",
    marginTop: 5,
  },

  cores: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
  },

  botao: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
  },

  textoBotao: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
  },
});
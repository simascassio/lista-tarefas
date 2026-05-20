import React, {
    useState
} from "react";

import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import {
    addDoc,
    collection
} from "firebase/firestore";

import { db } from "../../firebaseConfig";

import colors from "../styles/colors";

export default function AddTaskScreen({
  navigation
}: any) {

  const [titulo, setTitulo] =
  useState("");

  const [descricao, setDescricao] =
  useState("");

  async function salvarTarefa() {

    if (!titulo || !descricao) {

      Alert.alert(
        "Erro",
        "Preencha todos os campos"
      );

      return;
    }

    try {

      await addDoc(

        collection(db, "tarefas"),

        {
          titulo,
          descricao,
          concluida: false
        }

      );

      Alert.alert(
        "Sucesso",
        "Tarefa cadastrada"
      );

      navigation.goBack();

    } catch (error) {

      console.log(error);

    }
  }

  return (

    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder="Título"
        placeholderTextColor="#999"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Descrição"
        placeholderTextColor="#999"
        value={descricao}
        onChangeText={setDescricao}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={salvarTarefa}
      >

        <Text style={styles.botaoTexto}>

          Salvar Tarefa

        </Text>

      </TouchableOpacity>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: colors.background,

    padding: 20

  },

  input: {

    backgroundColor: colors.card,

    padding: 15,

    borderRadius: 10,

    marginBottom: 15,

    color: colors.text

  },

  botao: {

    backgroundColor: colors.primary,

    padding: 15,

    borderRadius: 10,

    alignItems: "center"

  },

  botaoTexto: {

    color: "#FFF",

    fontWeight: "bold",

    fontSize: 16

  }

});
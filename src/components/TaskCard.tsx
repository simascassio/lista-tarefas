import React from "react";

import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import {
    deleteDoc,
    doc,
    updateDoc
} from "firebase/firestore";

import { db } from "../../firebaseConfig";

import colors from "../styles/colors";

type Props = {

  tarefa: any;

};

export default function TaskCard({
  tarefa
}: Props) {

  async function concluirTarefa() {

    try {

      const tarefaRef =
      doc(db, "tarefas", tarefa.id);

      await updateDoc(tarefaRef, {

        concluida: !tarefa.concluida

      });

    } catch (error) {

      console.log(error);

    }
  }

  async function excluirTarefa() {

    try {

      await deleteDoc(
        doc(db, "tarefas", tarefa.id)
      );

    } catch (error) {

      console.log(error);

    }
  }

  return (

    <View style={styles.card}>

      <Text
        style={[
          styles.titulo,

          tarefa.concluida &&
          styles.concluida
        ]}
      >

        {tarefa.titulo}

      </Text>

      <Text style={styles.descricao}>

        {tarefa.descricao}

      </Text>

      <View style={styles.botoes}>

        <TouchableOpacity
          style={styles.botaoConcluir}
          onPress={concluirTarefa}
        >

          <Text style={styles.textoBotao}>
            ✔
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoExcluir}
          onPress={excluirTarefa}
        >

          <Text style={styles.textoBotao}>
            X
          </Text>

        </TouchableOpacity>

      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  card: {

    backgroundColor: colors.card,

    padding: 15,

    borderRadius: 12,

    marginBottom: 15

  },

  titulo: {

    color: colors.text,

    fontSize: 18,

    fontWeight: "bold"

  },

  concluida: {

    textDecorationLine: "line-through",

    color: colors.success

  },

  descricao: {

    color: colors.subText,

    marginTop: 5

  },

  botoes: {

    flexDirection: "row",

    marginTop: 15

  },

  botaoConcluir: {

    backgroundColor: colors.success,

    padding: 10,

    borderRadius: 8,

    marginRight: 10

  },

  botaoExcluir: {

    backgroundColor: colors.danger,

    padding: 10,

    borderRadius: 8

  },

  textoBotao: {

    color: "#FFF",

    fontWeight: "bold"

  }

});
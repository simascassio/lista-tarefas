import React, {
    useEffect,
    useState
} from "react";

import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import {
    collection,
    onSnapshot
} from "firebase/firestore";

import { db } from "../../firebaseConfig";

import TaskCard from "../components/TaskCard";

import colors from "../styles/colors";

export default function HomeScreen({
  navigation
}: any) {

  const [tarefas, setTarefas] =
  useState<any[]>([]);

  useEffect(() => {

    const unsubscribe = onSnapshot(

      collection(db, "tarefas"),

      (snapshot) => {

        const lista: any[] = [];

        snapshot.forEach((doc) => {

          lista.push({

            id: doc.id,

            ...doc.data()

          });

        });

        setTarefas(lista);

      }

    );

    return () => unsubscribe();

  }, []);

  return (

    <View style={styles.container}>

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <TaskCard tarefa={item} />

        )}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() =>
          navigation.navigate("Adicionar")
        }
      >

        <Text style={styles.botaoTexto}>
          +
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

  botao: {

    width: 65,

    height: 65,

    backgroundColor: colors.primary,

    borderRadius: 50,

    justifyContent: "center",

    alignItems: "center",

    position: "absolute",

    bottom: 30,

    right: 30

  },

  botaoTexto: {

    color: "#FFF",

    fontSize: 30,

    fontWeight: "bold"

  }

});
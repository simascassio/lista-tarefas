import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import {
  createNativeStackNavigator
} from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";

import AddTaskScreen from "./src/screens/AddTaskScreen";

const Stack = createNativeStackNavigator();

export default function App() {

  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "TaskFlow"
          }}
        />

        <Stack.Screen
          name="Adicionar"
          component={AddTaskScreen}
          options={{
            title: "Nova Tarefa"
          }}
        />

      </Stack.Navigator>

    </NavigationContainer>

  );
}
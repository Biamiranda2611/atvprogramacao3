// Atv Notificação

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginUsuario from "./LoginUsuario";
import CadastroUsuario from "./CadastroUsuario";
import EnvioNotificacao from "./EnvioNotificacao";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LoginUsuario">
        
        <Stack.Screen name="LoginUsuario" component={LoginUsuario} />

        <Stack.Screen name="CadastroUsuario" component={CadastroUsuario} />

        <Stack.Screen name="EnvioNotificacao" component={EnvioNotificacao} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

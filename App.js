import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Noticias from "./screens/Noticias";
import Detalhes from "./screens/Detalhes";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Noticias"
          component={Noticias}
          options={{ title: "Últimas Notícias" }}
        />

        <Stack.Screen
          name="Detalhes"
          component={Detalhes}
          options={{ title: "Notícia" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

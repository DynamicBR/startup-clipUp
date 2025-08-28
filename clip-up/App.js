import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

import { useFonts, OpenSans_400Regular } from "@expo-google-fonts/open-sans";

// ... dentro do seu componente
let [fontsLoaded] = useFonts({
  OpenSans_400Regular,
});

if (!fontsLoaded) {
  return <AppLoading />; // Mostra uma tela de carregamento enquanto as fontes carregam
}

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Olá, Mundo!</Text>
      {/* Aqui você vai adicionar os outros componentes do design */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#072e74', // Cor secundária do design
  },
});

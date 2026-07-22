import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { Colors } from "../theme";

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.title}>DailyFlow AI</Text>

        <Text style={styles.subtitle}>
          Organiza • Piensa • Ejecuta
        </Text>

        <Text style={styles.description}>
          Tu segundo cerebro digital
        </Text>
      </View>

      <Text style={styles.version}>
        Alpha 0.1
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 80,
    paddingHorizontal: 30,
  },

  title: {
    fontSize: 38,
    fontWeight: "700",
    color: Colors.primary,
    textAlign: "center",
  },

  subtitle: {
    marginTop: 18,
    fontSize: 20,
    color: Colors.text,
    textAlign: "center",
  },

  description: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: "center",
  },

  version: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
});
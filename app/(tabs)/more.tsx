import { Menu } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/shared/theme/colors";

export default function MoreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Menu color={colors.primary} size={30} />
        <Text style={styles.title}>More</Text>
        <Text style={styles.description}>
          Bible, prayer requests, testimonies, profile and settings will be organised here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, justifyContent: "center", alignItems: "center", padding: 28, gap: 12 },
  title: { color: colors.text, fontSize: 26, fontWeight: "700" },
  description: { color: colors.muted, fontSize: 14, textAlign: "center", lineHeight: 21 },
});

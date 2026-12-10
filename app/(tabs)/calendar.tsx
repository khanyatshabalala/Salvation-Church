import { CalendarDays } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/shared/theme/ThemeProvider";
import type { ThemeColors } from "@/shared/theme/colors";

export default function CalendarScreen() {
  const { colors } = useAppTheme();
  const styles = makeStyles(colors);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <CalendarDays color={colors.primary} size={30} />
        <Text style={styles.title}>Calendar</Text>
        <Text style={styles.description}>
          Branch services, church events, outings and schedule changes will appear here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

function makeStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { flex: 1, justifyContent: "center", alignItems: "center", padding: 28, gap: 12 },
    title: { color: colors.text, fontSize: 26, fontWeight: "700" },
    description: { color: colors.muted, fontSize: 14, textAlign: "center", lineHeight: 21 },
  });
}

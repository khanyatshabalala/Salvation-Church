import { BookOpen } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/shared/theme/ThemeProvider";
import type { ThemeColors } from "@/shared/theme/colors";

export default function WordScreen() {
  const { colors } = useAppTheme();
  const styles = makeStyles(colors);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <BookOpen color={colors.primary} size={30} />
        <Text style={styles.title}>The Word</Text>
        <Text style={styles.description}>
          Today&apos;s central message and the sermon archive will live here.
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

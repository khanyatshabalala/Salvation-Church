import { router } from "expo-router";
import { Bell, ChevronLeft } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/shared/theme/ThemeProvider";
import type { ThemeColors } from "@/shared/theme/colors";

export default function NotificationsScreen() {
  const { colors } = useAppTheme();
  const styles = makeStyles(colors);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft color={colors.text} size={24} />
        </Pressable>
        <Text style={styles.title}>Notifications</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.emptyState}>
        <View style={styles.iconCircle}>
          <Bell color={colors.primary} size={28} />
        </View>
        <Text style={styles.emptyTitle}>Church notifications</Text>
        <Text style={styles.description}>
          Announcements, service changes, event reminders and messages will appear here.
        </Text>
        <Text style={styles.note}>Notifications will be available when the app is connected to church updates.</Text>
      </View>
    </SafeAreaView>
  );
}

function makeStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      minHeight: 56, paddingHorizontal: 16, flexDirection: "row",
      alignItems: "center", justifyContent: "space-between",
    },
    backButton: {
      width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface,
      alignItems: "center", justifyContent: "center",
    },
    title: { color: colors.text, fontSize: 18, fontWeight: "700" },
    headerSpacer: { width: 40 },
    emptyState: {
      flex: 1, alignItems: "center", justifyContent: "center",
      paddingHorizontal: 36, paddingBottom: 56, gap: 12,
    },
    iconCircle: {
      width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primarySoft,
      alignItems: "center", justifyContent: "center", marginBottom: 6,
    },
    emptyTitle: { color: colors.text, fontSize: 19, fontWeight: "700" },
    description: { color: colors.muted, fontSize: 13, lineHeight: 20, textAlign: "center" },
    note: { color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: "center", marginTop: 8 },
  });
}

import { Bell, BookOpen, CalendarDays, ChevronRight } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/shared/theme/ThemeProvider";
import type { ThemeColors } from "@/shared/theme/colors";

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const styles = makeStyles(colors);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>SALVATION CHURCH OF THE REVIVAL OF FAITH</Text>
            <Text style={styles.heading}>Welcome</Text>
          </View>
          <View accessibilityLabel="Notifications" style={styles.iconButton}>
            <Bell color={colors.text} size={22} />
            <View style={styles.notificationDot} />
          </View>
        </View>

        <View style={styles.wordCard}>
          <View style={styles.cardIcon}>
            <BookOpen color={colors.primary} size={20} />
          </View>
          <Text style={styles.cardEyebrow}>TODAY'S WORD</Text>
          <Text style={styles.cardTitle}>Stay connected to the Word.</Text>
          <Text style={styles.cardDescription}>
            The latest message from our central leadership will appear here.
          </Text>
          <View style={styles.cardFooter}>
            <Text style={styles.cardLink}>Explore The Word</Text>
            <ChevronRight color={colors.primary} size={18} />
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Stay informed</Text>
          <Text style={styles.sectionSubtitle}>What's happening in the church</Text>
        </View>

        <View style={styles.placeholderCard}>
          <CalendarDays color={colors.muted} size={22} />
          <View style={styles.placeholderText}>
            <Text style={styles.placeholderTitle}>Upcoming services and events</Text>
            <Text style={styles.placeholderDescription}>
              Your branch schedule and church events will appear here.
            </Text>
          </View>
        </View>

        <View style={styles.placeholderCard}>
          <Bell color={colors.muted} size={22} />
          <View style={styles.placeholderText}>
            <Text style={styles.placeholderTitle}>Church announcements</Text>
            <Text style={styles.placeholderDescription}>
              Important updates from church leadership will appear here.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(colors: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    content: { padding: 20, paddingBottom: 32, gap: 22 },
    header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    eyebrow: { color: colors.muted, fontSize: 9, fontWeight: "700", letterSpacing: 1 },
    heading: { color: colors.text, fontSize: 30, fontWeight: "700", marginTop: 7 },
    iconButton: {
      width: 44, height: 44, borderRadius: 22, backgroundColor: colors.surface,
      alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: colors.border,
    },
    notificationDot: {
      position: "absolute", top: 9, right: 10, width: 8, height: 8,
      borderRadius: 4, backgroundColor: colors.notification,
    },
    wordCard: { backgroundColor: colors.surface, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: colors.border },
    cardIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center", marginBottom: 16 },
    cardEyebrow: { color: colors.primary, fontSize: 11, fontWeight: "700", letterSpacing: 1 },
    cardTitle: { color: colors.text, fontSize: 23, fontWeight: "700", marginTop: 8 },
    cardDescription: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 8 },
    cardFooter: { flexDirection: "row", alignItems: "center", marginTop: 18 },
    cardLink: { color: colors.primary, fontSize: 13, fontWeight: "700" },
    sectionHeader: { gap: 5 },
    sectionTitle: { color: colors.text, fontSize: 19, fontWeight: "700" },
    sectionSubtitle: { color: colors.muted, fontSize: 13 },
    placeholderCard: { flexDirection: "row", alignItems: "flex-start", gap: 14, padding: 16, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
    placeholderText: { flex: 1, gap: 5 },
    placeholderTitle: { color: colors.text, fontSize: 14, fontWeight: "600" },
    placeholderDescription: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  });
}

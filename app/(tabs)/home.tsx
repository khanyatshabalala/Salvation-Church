import { router } from "expo-router";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Megaphone,
} from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/shared/theme/ThemeProvider";
import type { ThemeColors } from "@/shared/theme/colors";

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const styles = makeStyles(colors);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headingCopy}>
            <Text style={styles.eyebrow}>SALVATION CHURCH OF THE REVIVAL OF FAITH</Text>
            <Text style={styles.heading}>Welcome</Text>
            <Text style={styles.subheading}>Stay connected with your church.</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open notifications"
            onPress={() => router.push("/(tabs)/notifications")}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          >
            <Bell color={colors.text} size={22} />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open Today's Word"
          onPress={() => router.push("/(tabs)/word")}
          style={({ pressed }) => [styles.wordCard, pressed && styles.pressed]}
        >
          <View style={styles.wordTopRow}>
            <View style={styles.cardIcon}>
              <BookOpen color={colors.primary} size={20} />
            </View>
            <Text style={styles.cardEyebrow}>TODAY&apos;S WORD</Text>
          </View>
          <Text style={styles.cardTitle}>A message for the church.</Text>
          <Text style={styles.cardDescription}>
            Read the latest message from our central leadership.
          </Text>
          <View style={styles.cardFooter}>
            <Text style={styles.cardLink}>Read today&apos;s message</Text>
            <ChevronRight color={colors.primary} size={18} />
          </View>
        </Pressable>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Your church at a glance</Text>
          <Text style={styles.sectionSubtitle}>Updates and information in one place.</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/(tabs)/calendar")}
          style={({ pressed }) => [styles.infoCard, pressed && styles.pressed]}
        >
          <View style={styles.infoIcon}>
            <CalendarDays color={colors.primary} size={21} />
          </View>
          <View style={styles.infoCopy}>
            <Text style={styles.infoTitle}>Services and events</Text>
            <Text style={styles.infoDescription}>
              View service times, church events and schedule changes.
            </Text>
            <Text style={styles.infoLink}>Open calendar</Text>
          </View>
          <ChevronRight color={colors.muted} size={18} />
        </Pressable>

        <View style={styles.infoCard}>
          <View style={[styles.infoIcon, styles.announcementIcon]}>
            <Megaphone color={colors.accent} size={21} />
          </View>
          <View style={styles.infoCopy}>
            <Text style={styles.infoTitle}>Church announcements</Text>
            <Text style={styles.infoDescription}>
              Important updates from church leadership will appear here.
            </Text>
            <Text style={styles.comingSoon}>Church updates will be connected soon</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(colors: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    content: { padding: 20, paddingBottom: 32, gap: 20 },
    header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
    headingCopy: { flex: 1, gap: 5 },
    eyebrow: { color: colors.muted, fontSize: 9, fontWeight: "700", letterSpacing: 0.8 },
    heading: { color: colors.text, fontSize: 30, fontWeight: "700", marginTop: 3 },
    subheading: { color: colors.muted, fontSize: 13 },
    iconButton: {
      width: 46, height: 46, borderRadius: 23, backgroundColor: colors.surface,
      alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: colors.border,
    },
    wordCard: {
      backgroundColor: colors.primarySoft, borderRadius: 20, padding: 20,
      borderWidth: 1, borderColor: colors.border,
    },
    wordTopRow: { flexDirection: "row", alignItems: "center", gap: 11 },
    cardIcon: {
      width: 40, height: 40, borderRadius: 12, backgroundColor: colors.surface,
      alignItems: "center", justifyContent: "center",
    },
    cardEyebrow: { color: colors.primary, fontSize: 11, fontWeight: "800", letterSpacing: 1 },
    cardTitle: { color: colors.text, fontSize: 23, fontWeight: "700", marginTop: 18 },
    cardDescription: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 7 },
    cardFooter: { flexDirection: "row", alignItems: "center", marginTop: 18 },
    cardLink: { color: colors.primary, fontSize: 13, fontWeight: "700" },
    sectionHeading: { gap: 5, marginTop: 2 },
    sectionTitle: { color: colors.text, fontSize: 19, fontWeight: "700" },
    sectionSubtitle: { color: colors.muted, fontSize: 13 },
    infoCard: {
      flexDirection: "row", alignItems: "flex-start", gap: 13, padding: 16,
      borderRadius: 16, backgroundColor: colors.surface,
      borderWidth: 1, borderColor: colors.border,
    },
    infoIcon: {
      width: 42, height: 42, borderRadius: 13, backgroundColor: colors.primarySoft,
      alignItems: "center", justifyContent: "center",
    },
    announcementIcon: { backgroundColor: colors.background },
    infoCopy: { flex: 1, gap: 6 },
    infoTitle: { color: colors.text, fontSize: 15, fontWeight: "700" },
    infoDescription: { color: colors.muted, fontSize: 12, lineHeight: 18 },
    infoLink: { color: colors.primary, fontSize: 12, fontWeight: "700", marginTop: 2 },
    comingSoon: { color: colors.muted, fontSize: 11, fontStyle: "italic", marginTop: 2 },
    pressed: { opacity: 0.75 },
  });
}

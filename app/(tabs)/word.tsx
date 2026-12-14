import { useState } from "react";
import { Archive, BookOpen, CalendarDays } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/shared/theme/ThemeProvider";
import type { ThemeColors } from "@/shared/theme/colors";

type WordSection = "today" | "archive";

export default function WordScreen() {
  const { colors } = useAppTheme();
  const styles = makeStyles(colors);
  const [activeSection, setActiveSection] = useState<WordSection>("today");

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <BookOpen color={colors.primary} size={24} />
          </View>
          <Text style={styles.eyebrow}>SALVATION CHURCH OF THE REVIVAL OF FAITH</Text>
          <Text style={styles.title}>The Word</Text>
          <Text style={styles.subtitle}>
            Stay rooted in the message shared by our church leadership.
          </Text>
        </View>

        <View style={styles.sectionTabs}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: activeSection === "today" }}
            onPress={() => setActiveSection("today")}
            style={[styles.sectionTab, activeSection === "today" && styles.activeSectionTab]}
          >
            <BookOpen color={activeSection === "today" ? colors.primary : colors.muted} size={17} />
            <Text style={[styles.sectionTabText, activeSection === "today" && styles.activeSectionTabText]}>
              Today&apos;s Word
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: activeSection === "archive" }}
            onPress={() => setActiveSection("archive")}
            style={[styles.sectionTab, activeSection === "archive" && styles.activeSectionTab]}
          >
            <Archive color={activeSection === "archive" ? colors.primary : colors.muted} size={17} />
            <Text style={[styles.sectionTabText, activeSection === "archive" && styles.activeSectionTabText]}>
              Archive
            </Text>
          </Pressable>
        </View>

        {activeSection === "today" ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <BookOpen color={colors.primary} size={27} />
            </View>
            <Text style={styles.cardEyebrow}>TODAY&apos;S CENTRAL MESSAGE</Text>
            <Text style={styles.emptyTitle}>The message will appear here</Text>
            <Text style={styles.emptyDescription}>
              When central leadership publishes Today&apos;s Word, you will be able
              to read the message, scripture reference and notes here.
            </Text>
            <View style={styles.infoRow}>
              <CalendarDays color={colors.muted} size={16} />
              <Text style={styles.infoText}>
                Messages are published by authorised church leadership.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Archive color={colors.primary} size={27} />
            </View>
            <Text style={styles.cardEyebrow}>MESSAGE ARCHIVE</Text>
            <Text style={styles.emptyTitle}>Your message archive</Text>
            <Text style={styles.emptyDescription}>
              Previously published church messages will be collected here so
              you can revisit their scriptures, notes and available recordings.
            </Text>
            <Text style={styles.infoText}>No archived messages are available yet.</Text>
          </View>
        )}

        <View style={styles.note}>
          <Text style={styles.noteTitle}>A note about daily readings</Text>
          <Text style={styles.noteDescription}>
            Today&apos;s Word is the central church message. Daily Bible reading
            plans and devotionals are a separate experience.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(colors: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    content: { padding: 20, paddingBottom: 36, gap: 22 },
    header: { alignItems: "flex-start", gap: 7 },
    headerIcon: {
      width: 48, height: 48, borderRadius: 15, backgroundColor: colors.primarySoft,
      alignItems: "center", justifyContent: "center", marginBottom: 5,
    },
    eyebrow: { color: colors.muted, fontSize: 9, fontWeight: "700", letterSpacing: 0.75 },
    title: { color: colors.text, fontSize: 30, fontWeight: "700" },
    subtitle: { color: colors.muted, fontSize: 13, lineHeight: 20 },
    sectionTabs: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: colors.border, gap: 22 },
    sectionTab: {
      flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 12,
      borderBottomWidth: 2, borderBottomColor: "transparent",
    },
    activeSectionTab: { borderBottomColor: colors.primary },
    sectionTabText: { color: colors.muted, fontSize: 13, fontWeight: "600" },
    activeSectionTabText: { color: colors.primary },
    emptyCard: {
      alignItems: "center", backgroundColor: colors.surface, borderRadius: 18,
      borderWidth: 1, borderColor: colors.border, paddingHorizontal: 22,
      paddingVertical: 28, gap: 12,
    },
    emptyIcon: {
      width: 56, height: 56, borderRadius: 18, backgroundColor: colors.primarySoft,
      alignItems: "center", justifyContent: "center", marginBottom: 3,
    },
    cardEyebrow: {
      color: colors.primary, fontSize: 10, fontWeight: "800",
      letterSpacing: 0.9, textAlign: "center",
    },
    emptyTitle: { color: colors.text, fontSize: 19, fontWeight: "700", textAlign: "center" },
    emptyDescription: { color: colors.muted, fontSize: 13, lineHeight: 20, textAlign: "center" },
    infoRow: {
      flexDirection: "row", alignItems: "center", gap: 8, marginTop: 7,
      paddingTop: 15, borderTopWidth: 1, borderTopColor: colors.border, alignSelf: "stretch",
    },
    infoText: { color: colors.muted, fontSize: 11, lineHeight: 17, flex: 1 },
    note: { backgroundColor: colors.primarySoft, borderRadius: 14, padding: 16, gap: 6 },
    noteTitle: { color: colors.text, fontSize: 13, fontWeight: "700" },
    noteDescription: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  });
}

import { Menu, Moon, Sun } from "lucide-react-native";
import { StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/shared/theme/ThemeProvider";
import type { ThemeColors } from "@/shared/theme/colors";

export default function MoreScreen() {
  const { colors, themeMode, setThemeMode } = useAppTheme();
  const styles = makeStyles(colors);
  const isDarkMode = themeMode === "dark";

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Menu color={colors.primary} size={30} />
        <Text style={styles.title}>More</Text>
        <Text style={styles.description}>
          Bible, prayer requests, testimonies, profile and settings will be organised here.
        </Text>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingIcon}>
              {isDarkMode ? (
                <Moon color={colors.primary} size={20} />
              ) : (
                <Sun color={colors.primary} size={20} />
              )}
            </View>
            <View style={styles.settingCopy}>
              <Text style={styles.settingTitle}>Dark mode</Text>
              <Text style={styles.settingDescription}>
                {isDarkMode ? "Dark appearance is enabled." : "Use the church's standard colours."}
              </Text>
            </View>
            <Switch
              accessibilityLabel="Enable dark mode"
              value={isDarkMode}
              onValueChange={(enabled) => setThemeMode(enabled ? "dark" : "light")}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

function makeStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { flex: 1, alignItems: "center", padding: 24, paddingTop: 48, gap: 12 },
    title: { color: colors.text, fontSize: 26, fontWeight: "700" },
    description: { color: colors.muted, fontSize: 14, textAlign: "center", lineHeight: 21 },
    settingsSection: { width: "100%", marginTop: 28, gap: 12 },
    sectionTitle: { color: colors.text, fontSize: 18, fontWeight: "700" },
    settingCard: {
      flexDirection: "row", alignItems: "center", gap: 12, padding: 16,
      borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    },
    settingIcon: {
      width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primarySoft,
      alignItems: "center", justifyContent: "center",
    },
    settingCopy: { flex: 1, gap: 4 },
    settingTitle: { color: colors.text, fontSize: 14, fontWeight: "700" },
    settingDescription: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  });
}

import { Tabs } from "expo-router";
import {
  BookOpen,
  CalendarDays,
  House,
  Menu,
  MessageCircle,
  Users,
} from "lucide-react-native";

import { useAppTheme } from "@/shared/theme/ThemeProvider";

const tabs = [
  { name: "home", title: "Home", Icon: House },
  { name: "word", title: "The Word", Icon: BookOpen },
  { name: "calendar", title: "Calendar", Icon: CalendarDays },
  { name: "groups", title: "Groups", Icon: Users },
  { name: "messages", title: "Messages", Icon: MessageCircle },
  { name: "more", title: "More", Icon: Menu },
] as const;

export default function TabLayout() {
  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 66,
          paddingTop: 8,
          paddingBottom: 8,
        },
      }}
    >
      {tabs.map(({ name, title, Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, size }) => (
              <Icon color={color} size={size} strokeWidth={2} />
            ),
          }}
        />
      ))}
      <Tabs.Screen name="notifications" options={{ href: null }} />
    </Tabs>
  );
}

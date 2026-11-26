import { Link } from "expo-router";
import { ScrollView, Text, View, Pressable } from "react-native";
import { useProgress } from "../store/progress";

const units = [
  { id: "1", title: "Coworking greetings", subtitle: "Pronouns · hello · introductions", color: "#DDF7EA", icon: "👋" },
  { id: "2", title: "Lunch, shared", subtitle: "Numbers · prices · splitting a bill", color: "#DDF2FF", icon: "🥢" },
  { id: "3", title: "Meet the team", subtitle: "Origins · work · where you're from", color: "#EEE8FF", icon: "💻" },
  { id: "4", title: "Coffee, your way", subtitle: "Ordering · customizations · cà phê", color: "#FFF0E8", icon: "🧋" },
];
const quick = [{ label: "Tones", href: "/tones", icon: "〰️", tint: "#FFF0E8" }, { label: "Draw", href: "/draw", icon: "✍️", tint: "#EEE8FF" }, { label: "Lessons", href: "/lessons/1", icon: "📚", tint: "#DDF2FF" }, { label: "Alphabet", href: "/draw", icon: "🔤", tint: "#DDF7EA" }] as const;
const styles = {
  page: { backgroundColor: "#FFFFFF", paddingHorizontal: 22, paddingTop: 18, paddingBottom: 36 } as const,
  eyebrow: { color: "#64748B", fontSize: 13, fontWeight: "700" as const, letterSpacing: 1.2 },
  title: { color: "#0F172A", fontSize: 32, fontWeight: "800" as const, letterSpacing: -1, marginTop: 8 },
  body: { color: "#64748B", fontSize: 15, lineHeight: 22 },
  card: { backgroundColor: "#F8FAFC", borderColor: "#E2E8F0", borderWidth: 1, borderRadius: 20, padding: 18 } as const,
};

export default function HomeScreen() {
  const completed = useProgress((state) => state.completed);
  const percent = Math.round((completed.length / units.length) * 100);
  return (
    <ScrollView style={{ backgroundColor: "#FFF" }} contentContainerStyle={styles.page}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={styles.eyebrow}>TIẾNG VIỆT STUDIO</Text>
        <View style={{ backgroundColor: "#FFF0E8", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 }}><Text style={{ color: "#D94C1A", fontWeight: "800" }}>🔥 3 day streak</Text></View>
      </View>
      <Text style={styles.title}>Xin chào! <Text>✦</Text></Text>
      <Text style={[styles.body, { marginTop: 5 }]}>A little Vietnamese, a lot of progress.</Text>

      <View style={[styles.card, { marginTop: 24, backgroundColor: "#FFF9F5", borderColor: "#FFE0D2" }]}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 12 }}>
          <Text style={{ color: "#0F172A", fontWeight: "800", fontSize: 16 }}>Your learning path</Text>
          <Text style={{ color: "#E85D2A", fontWeight: "800" }}>{percent}%</Text>
        </View>
        <View style={{ height: 9, backgroundColor: "#F1E5DF", borderRadius: 8, overflow: "hidden" }}><View style={{ height: 9, width: `${percent}%`, backgroundColor: "#FF6B35", borderRadius: 8 }} /></View>
        <Text style={[styles.body, { marginTop: 9, fontSize: 13 }]}>{completed.length} of {units.length} units checked off · go at your own pace</Text>
      </View>

      <Text style={{ fontSize: 19, fontWeight: "800", color: "#0F172A", marginTop: 28, marginBottom: 13 }}>Jump back in</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        {quick.map((item) => <Link key={item.label} href={item.href} asChild><Pressable style={{ width: "48%", flexGrow: 1, minHeight: 82, borderRadius: 17, backgroundColor: item.tint, padding: 15, justifyContent: "space-between" }}><Text style={{ fontSize: 19 }}>{item.icon}</Text><Text style={{ color: "#0F172A", fontWeight: "800" }}>{item.label} <Text style={{ color: "#64748B" }}>↗</Text></Text></Pressable></Link>)}
      </View>

      <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 28, marginBottom: 13 }}>
        <View><Text style={{ fontSize: 19, fontWeight: "800", color: "#0F172A" }}>Your curriculum</Text><Text style={[styles.body, { fontSize: 13, marginTop: 3 }]}>Four tiny steps. No pressure.</Text></View>
        <Text style={{ fontSize: 12, fontWeight: "700", color: "#94A3B8" }}>SELF-PACED</Text>
      </View>
      {units.map((unit, index) => {
        const done = completed.includes(unit.id);
        return <Link key={unit.id} href={`/lessons/${unit.id}`} asChild><Pressable style={[styles.card, { flexDirection: "row", alignItems: "center", marginBottom: 10, padding: 14 }]}>
          <View style={{ width: 48, height: 48, borderRadius: 15, backgroundColor: unit.color, alignItems: "center", justifyContent: "center", marginRight: 13 }}><Text style={{ fontSize: 22 }}>{unit.icon}</Text></View>
          <View style={{ flex: 1 }}><Text style={{ fontSize: 15, fontWeight: "800", color: "#0F172A" }}>{String(index + 1).padStart(2, "0")}  {unit.title}</Text><Text style={[styles.body, { fontSize: 12, marginTop: 4 }]}>{unit.subtitle}</Text></View>
          <View style={{ width: 23, height: 23, borderRadius: 7, borderWidth: 1.5, borderColor: done ? "#FF6B35" : "#CBD5E1", backgroundColor: done ? "#FF6B35" : "#FFF", alignItems: "center", justifyContent: "center" }}><Text style={{ color: "#FFF", fontWeight: "900" }}>{done ? "✓" : ""}</Text></View>
        </Pressable></Link>;
      })}
      <Text style={{ fontSize: 19, fontWeight: "800", color: "#0F172A", marginTop: 18, marginBottom: 10 }}>Grammar pocket note</Text>
      <View style={styles.card}><Text style={{ fontWeight: "800", color: "#0F172A", marginBottom: 5 }}>Pronouns are relationship-shaped.</Text><Text style={styles.body}>Vietnamese pronouns often reflect age, familiarity, and context. Listen for how people introduce themselves, then follow their lead.</Text></View>
    </ScrollView>
  );
}

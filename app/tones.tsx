import { ScrollView, Text, View, Pressable } from "react-native";
import Svg, { Path, Line } from "react-native-svg";
import * as Speech from "expo-speech";
import { useState } from "react";

const tones = [
  { name: "Ngang", mark: "ma", meaning: "level", desc: "Mid, steady and even.", path: "M8 45 L132 45", color: "#38A878", word: "ma" },
  { name: "Huyền", mark: "mà", meaning: "falling", desc: "A smooth fall from mid to low.", path: "M8 27 C48 30 88 60 132 68", color: "#5289D8", word: "mà" },
  { name: "Sắc", mark: "má", meaning: "rising", desc: "A bright rise toward a high pitch.", path: "M8 63 C53 59 92 31 132 18", color: "#E8754A", word: "má" },
  { name: "Hỏi", mark: "mả", meaning: "dipping-rising", desc: "Falls, then turns back upward.", path: "M8 25 C40 34 58 67 83 63 C106 60 118 42 132 37", color: "#9975CF", word: "mả" },
  { name: "Ngã", mark: "mã", meaning: "high-broken", desc: "A rising tone with a glottal break (Northern standard).", path: "M8 60 C43 54 48 36 67 41 L75 26 C95 22 111 15 132 10", color: "#D58B31", word: "mã" },
  { name: "Nặng", mark: "mạ", meaning: "low, checked", desc: "Short, tense and low, often with a glottal stop.", path: "M8 35 C48 40 77 63 104 70 L132 72", color: "#D85D71", word: "mạ" },
];
const styles = { page: { padding: 22, paddingBottom: 40, backgroundColor: "#FFF" } as const, body: { color: "#64748B", fontSize: 14, lineHeight: 21 } };

export default function TonesScreen() {
  const [playing, setPlaying] = useState<string | null>(null);
  const speak = (word: string, name: string) => {
    setPlaying(name);
    Speech.speak(word, { language: "vi-VN", rate: 0.72, onDone: () => setPlaying(null), onStopped: () => setPlaying(null) });
  };
  return <ScrollView style={{ backgroundColor: "#FFF" }} contentContainerStyle={styles.page}>
    <Text style={{ color: "#64748B", fontWeight: "700", letterSpacing: 1 }}>SOUND LAB · 01</Text>
    <Text style={{ color: "#0F172A", fontWeight: "900", fontSize: 31, marginTop: 7 }}>Six tones, one syllable.</Text>
    <Text style={[styles.body, { marginTop: 7, marginBottom: 18 }]}>Follow the pitch line. Tap a card to hear a Vietnamese voice say the sample.</Text>
    {tones.map((tone) => <View key={tone.name} style={{ borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 18, backgroundColor: "#F8FAFC", padding: 14, marginBottom: 10 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}><Text style={{ fontSize: 26, fontWeight: "900", color: tone.color }}>{tone.mark}</Text><View><Text style={{ color: "#0F172A", fontWeight: "800", fontSize: 16 }}>{tone.name}</Text><Text style={{ color: "#94A3B8", fontSize: 12 }}>{tone.meaning}</Text></View></View>
        <Pressable onPress={() => speak(tone.word, tone.name)} style={{ backgroundColor: playing === tone.name ? "#FFE2D6" : "#FFF", borderColor: "#E2E8F0", borderWidth: 1, borderRadius: 13, paddingHorizontal: 13, paddingVertical: 9 }}><Text style={{ color: "#D94C1A", fontWeight: "800" }}>{playing === tone.name ? "Playing…" : "▶ Hear"}</Text></Pressable>
      </View>
      <Svg height="88" width="100%" viewBox="0 0 140 86" style={{ marginTop: 9 }}><Line x1="7" y1="70" x2="133" y2="70" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 4"/><Line x1="7" y1="15" x2="133" y2="15" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 4"/><Path d={tone.path} fill="none" stroke={tone.color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></Svg>
      <Text style={{ color: "#64748B", fontSize: 13 }}>{tone.desc}</Text>
    </View>)}
    <View style={{ backgroundColor: "#F0F7FF", borderColor: "#CFE5FF", borderWidth: 1, padding: 16, borderRadius: 18, marginTop: 5 }}><Text style={{ color: "#0F172A", fontWeight: "800", marginBottom: 5 }}>Northern baseline · a Southern note</Text><Text style={styles.body}>These contours use a Hanoi-oriented teaching baseline. In many Southern varieties, hỏi and ngã are pronounced alike or very similarly. Regional speech varies—both are valid ways to speak Vietnamese.</Text></View>
    <Text style={{ color: "#94A3B8", fontSize: 12, marginTop: 12 }}>Audio uses your device's Vietnamese text-to-speech voice; availability varies by device.</Text>
  </ScrollView>;
}

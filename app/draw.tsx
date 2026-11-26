import { useRef, useState } from "react";
import { PanResponder, Pressable, ScrollView, Text, View } from "react-native";
import Svg, { Path, Circle, Line } from "react-native-svg";
import * as Haptics from "expo-haptics";

export default function DrawScreen() {
  const [paths, setPaths] = useState<string[]>([]);
  const [current, setCurrent] = useState("");
  const [message, setMessage] = useState("Trace the guide, then tap check.");
  const responder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (event) => setCurrent(`M ${event.nativeEvent.locationX} ${event.nativeEvent.locationY}`),
    onPanResponderMove: (event) => setCurrent((path) => `${path} L ${event.nativeEvent.locationX} ${event.nativeEvent.locationY}`),
    onPanResponderRelease: () => setCurrent((path) => { if (path) setPaths((items) => [...items, path]); return ""; }),
  })).current;
  const check = async () => {
    if (!paths.length) { setMessage("Add a stroke first—you've got this!"); await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); return; }
    setMessage("Nice start! Keep practicing the shape and direction.");
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };
  const clear = () => { setPaths([]); setCurrent(""); setMessage("Canvas cleared. Try the guide again."); };
  const undo = () => { setPaths((items) => items.slice(0, -1)); setMessage("Last stroke undone."); };
  return <ScrollView style={{ backgroundColor: "#FFF" }} contentContainerStyle={{ padding: 22, paddingBottom: 40 }}>
    <Text style={{ color: "#64748B", fontWeight: "700", letterSpacing: 1 }}>LETTER WORKSHOP · 02</Text>
    <Text style={{ color: "#0F172A", fontWeight: "900", fontSize: 31, marginTop: 7 }}>Make your marks.</Text>
    <Text style={{ color: "#64748B", fontSize: 14, lineHeight: 21, marginTop: 7, marginBottom: 18 }}>Practice the shapes that make Vietnamese letters sing. Draw with your finger.</Text>
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}><Text style={{ color: "#0F172A", fontSize: 17, fontWeight: "800" }}>Dấu sắc · acute accent</Text><Text style={{ color: "#9975CF", fontWeight: "800" }}>1 stroke</Text></View>
    <View {...responder.panHandlers} style={{ height: 270, borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 20, overflow: "hidden", backgroundColor: "#FBFCFE" }}>
      <Svg width="100%" height="100%" viewBox="0 0 320 270">
        <Line x1="18" y1="230" x2="302" y2="230" stroke="#EDF1F5" strokeWidth="1" strokeDasharray="3 5" />
        <Path d="M115 153 L205 68" fill="none" stroke="#C8B9EB" strokeWidth="13" strokeLinecap="round" opacity="0.36" />
        <Path d="M115 153 L205 68" fill="none" stroke="#A78BFA" strokeWidth="2" strokeDasharray="4 6" />
        <Circle cx="115" cy="153" r="11" fill="#FF6B35" /><TextAnchor />
        {paths.map((path, index) => <Path key={index} d={path} fill="none" stroke="#FF6B35" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />)}
        {!!current && <Path d={current} fill="none" stroke="#FF6B35" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />}
      </Svg>
    </View>
    <Text style={{ color: "#64748B", fontSize: 13, marginTop: 10 }}>{message}</Text>
    <View style={{ flexDirection: "row", gap: 9, marginTop: 15 }}>
      <Pressable onPress={undo} style={{ flex: 1, borderColor: "#E2E8F0", borderWidth: 1, borderRadius: 14, paddingVertical: 13, alignItems: "center" }}><Text style={{ color: "#334155", fontWeight: "800" }}>↶ Undo</Text></Pressable>
      <Pressable onPress={clear} style={{ flex: 1, borderColor: "#E2E8F0", borderWidth: 1, borderRadius: 14, paddingVertical: 13, alignItems: "center" }}><Text style={{ color: "#334155", fontWeight: "800" }}>Clear</Text></Pressable>
      <Pressable onPress={check} style={{ flex: 1, backgroundColor: "#FF6B35", borderRadius: 14, paddingVertical: 13, alignItems: "center" }}><Text style={{ color: "#FFF", fontWeight: "900" }}>✓ Check</Text></Pressable>
    </View>
    <View style={{ backgroundColor: "#F8FAFC", borderColor: "#E2E8F0", borderWidth: 1, borderRadius: 18, padding: 16, marginTop: 20 }}><Text style={{ color: "#0F172A", fontWeight: "800", marginBottom: 6 }}>More marks to explore</Text><Text style={{ color: "#64748B", fontSize: 14, lineHeight: 22 }}>Dấu huyền ` · dấu hỏi ̉ · dấu ngã ˜ · dấu nặng ̣ · nón ^ (â, ê, ô) · râu ̛ (ơ, ư) · barred đ</Text><Text style={{ color: "#94A3B8", fontSize: 12, marginTop: 8 }}>Check currently confirms a practice stroke; shape-matching feedback is a next step.</Text></View>
  </ScrollView>;
}

function TextAnchor() { return <><Path d="M115 147 L115 159 M109 153 L121 153" stroke="#FFF" strokeWidth="2" strokeLinecap="round" /></>; }

// VariationsScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import Slider from "@react-native-community/slider";

export default function VariationsScreen() {
  const [color, setColor] = useState(50);
  const [size, setSize] = useState(32);
  const [complexity, setComplexity] = useState(75);

  const variations = [
    {
      id: 1,
      uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlrbtcEWKWowakbsyB2F8zgKL9bGfPVvUR0ag631fDb_nRgh6_Qcf792RJL3a4mVrOEmj4utIvNuJ711xF0dYQ5203IvWTlQBlmRzI9sQGKqJhDIVaqsukVKJY0HH-JgdEljO0rEaL4yf9bD4FxJMJNg-IaGr9t7ugIQSdW49cbWmBkNqzceNJbsamvMB6BKJMmT9dJ2GoQEA9teK9FKFTfSUbVZsLJUN9oMmbT_JPJawrGOYQZsAayvksx5PTedms4VzWpcLOv-t6",
      label: "Variation 1",
    },
    {
      id: 2,
      uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAolC6WOmfB49rU7i3_UP3DuGsOx-74rMOajYS0VfVRnalN_1aV2QxIPxqXuJu3-4ni-M0AYW_d5HQR8oG3a8oII6DwohewZm03pK50FmGcRra6Q1QeVz5-Bnpi9qHfnHSJin7-5EZ1w-AtVLJuqOqZ-ReZnTZHBPPBTZM9Xzzhu3CS7X6_j00ZVoTIIBNnUHIHGUXqGZgA3gN9mWpKZYnTTeIrBzYgGmEmgXUYGIySSjxzUrviyiJA89mKfokMmEiVzpL2eC4nTCVK",
      label: "Variation 2",
    },
    {
      id: 3,
      uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhaUlyQlWd4D10LjuAM5xZWt43jzocjLhto4-V-bgjI_ydL0XQurIZFpGZENmHw8WTdo8FeQkm9Xb7I952j_5ENuwP9bwp4Cz6i1bk9_PiWOghWoN4TOnlTwuZEYWNBNokthd8wCK4bq1lXcrLgnVrDDIl1-4LDtGQ7GkW33Dv0SaYbUM9Nx5s_8jzNiMqDIdV4ZDQbAUKWMZqR7mm6bLchAlEK-OgUodFlYuA0Ev1zEKeXVlhqvk5XyifYT0Onc_sQRHl-jVNcr33",
      label: "Variation 3",
    },
    {
      id: 4,
      uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtq_rFZatvgWLIEtdf_KyWLnS7fbJx3DSz0ksgDCc2EMqUkvdIX3v2U3svi3kz6tzcHOQFUjerUHnh-KvZ85zPiB1YlzZsKBLa5fr9hXmz6gHcb-cTnvPz5OwJxFVVp-30IUhY-VgybQoaUbhSQK0-LN9_rWn1Yj9de50k23dAVJK1lwIMqGkshteTMbAH90fBnOkz9YSH0egiaVQfh0h45WebtcPqi7n_cwdjn_Gld8oZeeRIYiqO_UuaKL4Roa4wT-fB_-2VrBXj",
      label: "Variation 4",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.back}>←</Text>
        <Text style={styles.headerTitle}>Lipikolam</Text>
      </View>

      {/* Variations Scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollRow}
      >
        {variations.map((item) => (
          <View key={item.id} style={styles.variationCard}>
            <Image source={{ uri: item.uri }} style={styles.variationImage} />
            <Text style={styles.variationLabel}>{item.label}</Text>
          </View>
        ))}
      </ScrollView>

      <ScrollView style={styles.filters}>
        {/* Style */}
        <Text style={styles.sectionTitle}>Style</Text>
        <View style={styles.rowWrap}>
          <TouchableOpacity style={styles.activeChip}>
            <Text style={styles.activeChipText}>Pulli</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Freehand</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Rangoli</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Symmetry</Text>
          </TouchableOpacity>
        </View>

        {/* Region */}
        <Text style={styles.sectionTitle}>Region</Text>
        <View style={styles.rowWrap}>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Tamil Nadu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.activeChip}>
            <Text style={styles.activeChipText}>Andhra</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Karnataka</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Kerala</Text>
          </TouchableOpacity>
        </View>

        {/* Controls */}
        <Text style={styles.sectionTitle}>Controls</Text>
        <View>
          <Text style={styles.label}>Color</Text>
          <Slider value={color} onValueChange={setColor} minimumValue={0} maximumValue={100} />
          <Text style={styles.label}>Size</Text>
          <Slider value={size} onValueChange={setSize} minimumValue={0} maximumValue={100} />
          <Text style={styles.label}>Complexity</Text>
          <Slider
            value={complexity}
            onValueChange={setComplexity}
            minimumValue={0}
            maximumValue={100}
          />
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.navBar}>
        <Text style={styles.navActive}>⬆️ Upload</Text>
        <Text style={styles.nav}>🖼 My Kolams</Text>
        <Text style={styles.nav}>👥 Community</Text>
        <Text style={styles.nav}>👤 Profile</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f7f6" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  back: { fontSize: 20, marginRight: 10 },
  headerTitle: { flex: 1, textAlign: "center", fontWeight: "bold", fontSize: 18 },

  scrollRow: { paddingVertical: 16, paddingHorizontal: 8 },
  variationCard: { width: 220, marginRight: 16 },
  variationImage: { width: "100%", aspectRatio: 1, borderRadius: 12 },
  variationLabel: { textAlign: "center", marginTop: 6, color: "#333" },

  filters: { paddingHorizontal: 16 },
  sectionTitle: { fontWeight: "bold", fontSize: 16, marginTop: 16, marginBottom: 8 },
  rowWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },

  chip: {
    backgroundColor: "#eee",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    margin: 4,
  },
  chipText: { color: "#555", fontSize: 14 },
  activeChip: {
    backgroundColor: "#ec6d13",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    margin: 4,
  },
  activeChipText: { color: "#fff", fontSize: 14 },

  label: { fontSize: 14, marginTop: 12, marginBottom: 4, color: "#333" },

  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingVertical: 10,
  },
  nav: { fontSize: 12, color: "#555" },
  navActive: { fontSize: 12, fontWeight: "bold", color: "#ec6d13" },
});

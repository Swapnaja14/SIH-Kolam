import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons"; // or react-native-vector-icons

export default function KolamPlayground() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="arrow-back" size={24} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kolam Playground</Text>
        <View style={{ width: 40, height: 40 }} />
      </View>

      {/* Main */}
      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <View style={styles.bannerWrapper}>
          <Image
            style={styles.banner}
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxicediUafjvzxwqNkKAxcbCOroiIcQj4T0wsfHvidJCtoX28x35jnlLGV02An6L8L2lPC7ZKxl7KtHFFsi1EgzrZFv06MqHdxsJZjDj7xd9TjjGLptWaahwUq4XmkYw60wgj9WThPG9YTSHWAtTxtqx0OsNbRj2XPsCC7oFI6_LShRNG2rm6V6AvnAgGGjoknsai4cgiU05e_WOycfYr-W-gYjTTAwiuMGEYwjNcaDJAaNU3GSznIwh8cFO1KItoM4riziZrn6A",
            }}
          />
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Unlock next level Kolams</Text>
          <Text style={styles.cardSubtitle}>by solving symmetry puzzles.</Text>
        </View>

        {/* Beginner Section */}
        <Text style={styles.sectionTitle}>Beginner</Text>
        <View style={styles.levelBox}>
          <Image
            style={styles.levelImage}
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCk5NkXO3EnVMpFwBwnuaX9RUXRgWL6MgBjEpdyNqcVRcsfUWhDGhWijJOsbWsScfb4lm3ccJhWiO8FPrFaLaiEHtz9oSJfEGjqKsvYbA_5eRkPoAuKTy9IpcldkohEw4RFYrsC8XLSfBO3u0K2B2gY84Io-sjHN5hjOQMPL7HVGR89bpfkPImieFwSmHxGwSlvsFXlrcmi0pry_1Jf5J25OfX9-nLhhH0xKnShZvuy82dCogn6cTnapk-TM0wUn4uRs2JpKl4-4w",
            }}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.levelSmall}>Level 1</Text>
            <Text style={styles.levelTitle}>Symmetry Basics</Text>
            <Text style={styles.levelDesc}>Learn the fundamental principles of symmetry.</Text>
          </View>
          <MaterialIcons name="lock-open" size={20} color="#666" />
        </View>

        {/* Certification */}
        <Text style={styles.sectionTitle}>Certification</Text>
        <View style={styles.certCard}>
          <View style={styles.certHeader}>
            <Text style={styles.certText}>Certification Progress</Text>
            <Text style={styles.certPercent}>60%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: "60%" }]} />
          </View>
          <TouchableOpacity style={styles.certButton}>
            <Text style={styles.certButtonText}>Start Certification</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="home" size={24} color="#666" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="add-circle" size={24} color="#666" />
          <Text style={styles.navText}>Create</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="school" size={24} color="#ec7f13" />
          <Text style={[styles.navText, { color: "#ec7f13", fontWeight: "bold" }]}>Learn</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="shopping-bag" size={24} color="#666" />
          <Text style={styles.navText}>Shop</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="groups" size={24} color="#666" />
          <Text style={styles.navText}>Community</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f7f6" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f8f7f6",
  },
  iconButton: { width: 40, height: 40, justifyContent: "center", alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#111" },
  main: { flex: 1 },
  bannerWrapper: { height: 180, width: "100%" },
  banner: { width: "100%", height: "100%", borderRadius: 0 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: -30,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#111" },
  cardSubtitle: { color: "#666", marginTop: 4 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", margin: 16, color: "#111" },
  levelBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#fdecd9",
  },
  levelImage: { width: 80, height: 80, borderRadius: 8, marginRight: 12 },
  levelSmall: { fontSize: 12, fontWeight: "600", color: "#ec7f13" },
  levelTitle: { fontSize: 16, fontWeight: "bold", color: "#111" },
  levelDesc: { fontSize: 12, color: "#666" },
  certCard: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
    elevation: 2,
  },
  certHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  certText: { fontSize: 14, color: "#111" },
  certPercent: { fontSize: 14, fontWeight: "bold", color: "#ec7f13" },
  progressBar: { height: 8, borderRadius: 4, backgroundColor: "#ddd", marginBottom: 16 },
  progressFill: { height: 8, borderRadius: 4, backgroundColor: "#ec7f13" },
  certButton: {
    backgroundColor: "#ec7f13",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  certButtonText: { color: "#fff", fontWeight: "bold" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  navItem: { alignItems: "center" },
  navText: { fontSize: 12, color: "#666", marginTop: 2 },
});

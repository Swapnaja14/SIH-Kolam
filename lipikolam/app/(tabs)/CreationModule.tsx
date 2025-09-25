import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn}>
          <MaterialIcons name="arrow-back" size={24} color="#181411" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kolam Design Studio</Text>
      </View>

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.main}>
        {/* Explore Kolam Styles */}
        <View>
          <Text style={styles.sectionTitle}>Explore Kolam Styles</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.rowGap}
          >
            <TouchableOpacity style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Tamil Nadu</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Andhra Pradesh</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Karnataka</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* AI Kolam Generator */}
        <View>
          <Text style={styles.sectionTitle}>AI-Assisted Kolam Generator</Text>
          <View style={styles.rowWrap}>
            <TouchableOpacity style={styles.tagPrimary}>
              <Text style={styles.tagPrimaryText}>Dots</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Freehand</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Pulli Kolam</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Rangoli</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.primaryFullBtn}>
            <Text style={styles.primaryFullBtnText}>Generate Kolam</Text>
          </TouchableOpacity>
        </View>

        {/* Relaxation Mode */}
        <View>
          <Text style={styles.sectionTitle}>Relaxation Mode</Text>
          <Text style={styles.mutedText}>
            Draw freely, and let AI complete your Kolam design.
          </Text>
          <TouchableOpacity style={styles.secondaryFullBtn}>
            <Text style={styles.secondaryBtnText}>Start Drawing</Text>
          </TouchableOpacity>
        </View>

        {/* Export Options */}
        <View>
          <Text style={styles.sectionTitle}>Export Options</Text>
          <Text style={styles.mutedText}>
            Download your designs in PNG, SVG, or experience them in AR.
          </Text>
          <View style={styles.rowWrap}>
            <TouchableOpacity style={styles.secondaryFullBtn}>
              <Text style={styles.secondaryBtnText}>Download</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryFullBtn}>
              <Text style={styles.secondaryBtnText}>AR View</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Footer Nav */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="home" size={24} color="#897561" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.createIconWrapper}>
            <MaterialIcons name="add" size={24} color="#ec7f13" />
          </View>
          <Text style={styles.navTextActive}>Create</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="school" size={24} color="#897561" />
          <Text style={styles.navText}>Learn</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="shopping-bag" size={24} color="#897561" />
          <Text style={styles.navText}>Shop</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="groups" size={24} color="#897561" />
          <Text style={styles.navText}>Community</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f7f6" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    justifyContent: "space-between",
  },
  headerBtn: {
    padding: 8,
    borderRadius: 9999,
  },
  headerTitle: { flex: 1, textAlign: "center", fontSize: 18, fontWeight: "bold" },
  main: { padding: 16, gap: 24 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  rowGap: { flexDirection: "row", gap: 12 },
  rowWrap: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 8 },
  primaryBtn: {
    backgroundColor: "#ec7f13",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  primaryBtnText: { color: "#fff", fontWeight: "600" },
  secondaryBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  secondaryBtnText: { color: "#181411" },
  tagPrimary: {
    backgroundColor: "#ec7f13",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagPrimaryText: { color: "#fff", fontWeight: "600" },
  primaryFullBtn: {
    backgroundColor: "#ec7f13",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  primaryFullBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  secondaryFullBtn: {
    backgroundColor: "#fff",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    marginTop: 8,
  },
  mutedText: { color: "#897561", marginBottom: 12 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingVertical: 8,
    backgroundColor: "#fff",
  },
  navItem: { alignItems: "center" },
  navText: { fontSize: 12, color: "#897561" },
  navTextActive: { fontSize: 12, color: "#ec7f13", fontWeight: "600" },
  createIconWrapper: {
    backgroundColor: "#ffe6cc",
    padding: 8,
    borderRadius: 9999,
  },
});

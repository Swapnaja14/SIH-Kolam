import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

/* ---------- MAIN SCREEN ---------- */
export default function ExportKolamScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="arrow-back" size={24} color="#221810" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Export Kolam</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Main */}
      <ScrollView
        style={styles.main}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Kolam Image */}
        <View style={styles.imageWrapper}>
          <ImageBackground
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4JWQag8-fNQ5G5zvi3al-eVmcyboh1EPnUoV6D-w56IocZLpjSe57oH0gHxtcnK1zHuK9w1QXa6HeYaNsOgVgCwaQhQrczwSQ4qE4tqIVumsHmnWcepTw2GQ6e3E628ygl8lkGv5pFAQDqkEAOXhmXGuMqyLWSTYJoa_w1TlgNOSNIGG6FZ6GZuZzNGh-HGIwTN7K7nxvLiARPe-XligDiQBfSLC2yNUwFbHeYeU8mSi_bMAV-010cCutLLRDFNXcFBjsPODfIB_3",
            }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {/* Export Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Export Options</Text>
          <OptionRow icon="image" label="PNG" action="Export" />
          <OptionRow icon="layers" label="SVG" action="Export" />
          <OptionRow icon="view-in-ar" label="AR View" action="View" />
        </View>

        {/* Share / Download */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Share or Download</Text>

          <OptionRow icon="share" label="Share to Community" action="Share" />

          <View style={styles.optionRow}>
            <View style={styles.optionLeft}>
              <MaterialIcons name="download" size={24} color="#ec6d13" />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.optionLabel}>
                  Download with Math Breakdown
                </Text>
                <Text style={styles.optionSubText}>
                  Includes mathematical details of the Kolam
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "#ec6d13" }]}
            >
              <Text style={[styles.actionText, { color: "#fff" }]}>
                Download
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        <NavItem icon="cloud-upload" label="Upload" active />
        <NavItem icon="photo-library" label="My Kolams" />
        <NavItem icon="groups" label="Community" />
        <NavItem icon="person" label="Profile" />
      </View>
    </SafeAreaView>
  );
}

/* ---------- REUSABLE COMPONENTS ---------- */
type OptionRowProps = {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  action: string;
};

const OptionRow = ({ icon, label, action }: OptionRowProps) => (
  <View style={styles.optionRow}>
    <View style={styles.optionLeft}>
      <MaterialIcons name={icon} size={24} color="#ec6d13" />
      <Text style={styles.optionLabel}>{label}</Text>
    </View>
    <TouchableOpacity style={styles.actionBtn}>
      <Text style={styles.actionText}>{action}</Text>
    </TouchableOpacity>
  </View>
);

type NavItemProps = {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  active?: boolean;
};

const NavItem = ({ icon, label, active = false }: NavItemProps) => (
  <View style={styles.navItem}>
    <MaterialIcons
      name={icon}
      size={30}
      color={active ? "#ec6d13" : "#888"}
    />
    <Text style={active ? styles.navTextActive : styles.navText}>{label}</Text>
  </View>
);

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f7f6" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#221810" },

  main: { flex: 1 },
  imageWrapper: { padding: 16 },
  image: { width: "100%", height: 200, borderRadius: 12, overflow: "hidden" },

  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#221810",
    marginBottom: 12,
  },

  optionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#eee",
  },
  optionLeft: { flexDirection: "row", alignItems: "center" },
  optionLabel: {
    fontSize: 15,
    fontWeight: "500",
    color: "#221810",
    marginLeft: 12,
  },
  optionSubText: { fontSize: 12, color: "#666" },

  actionBtn: {
    backgroundColor: "rgba(236,109,19,0.15)",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  actionText: { color: "#ec6d13", fontSize: 14, fontWeight: "500" },

  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingVertical: 10,
    backgroundColor: "#f8f7f6",
  },
  navItem: { alignItems: "center" },
  navText: { fontSize: 12, color: "#888", marginTop: 4 },
  navTextActive: { fontSize: 12, fontWeight: "bold", color: "#ec6d13", marginTop: 4 },
});

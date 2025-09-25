// CommunityScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

const ForumItem = ({ title, description }) => (
  <TouchableOpacity style={styles.forumItem}>
    <View style={styles.iconBox}>
      <Text style={styles.iconText}>★</Text>
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.forumTitle}>{title}</Text>
      <Text style={styles.forumDesc}>{description}</Text>
    </View>
  </TouchableOpacity>
);

const NavTab = ({ label, active }) => (
  <TouchableOpacity style={[styles.navTab, active && styles.navTabActive]}>
    <Text style={[styles.navTabText, active && styles.navTabTextActive]}>
      {label}
    </Text>
  </TouchableOpacity>
);

export default function CommunityScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Community</Text>
        <TouchableOpacity style={styles.searchBtn}>
          <Text style={{ fontSize: 16 }}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.navBar}>
        <NavTab label="Forums" active />
        <NavTab label="Competitions" />
        <NavTab label="Contributors" />
      </View>

      {/* Forums */}
      <ScrollView style={styles.main}>
        <Text style={styles.sectionTitle}>Forums</Text>
        <ForumItem
          title="Kolam Design Exchange"
          description="Share your Kolam designs, ask questions, and connect with fellow enthusiasts."
        />
        <ForumItem
          title="Kolam History & Techniques"
          description="Discuss the history, techniques, and cultural significance of Kolam."
        />
        <ForumItem
          title="Feedback & Mentorship"
          description="Get feedback on your Kolam designs and learn from experienced artisans."
        />
        <ForumItem
          title="Regional Kolam Styles"
          description="Connect with Kolam artisans from different regions and learn about their unique styles."
        />
        <ForumItem
          title="Kolam in Culture & Traditions"
          description="Discuss the use of Kolam in festivals, rituals, and daily life."
        />
      </ScrollView>

      {/* Footer Navigation */}
      <View style={styles.footer}>
        <Text style={styles.footerLink}>🏠 Home</Text>
        <Text style={styles.footerLink}>➕ Create</Text>
        <Text style={styles.footerLink}>📘 Learn</Text>
        <Text style={styles.footerLink}>🛍️ Shop</Text>
        <Text style={[styles.footerLink, styles.activeFooter]}>👥 Community</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f7f6" },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  headerText: { fontSize: 18, fontWeight: "bold", flex: 1, textAlign: "center" },
  searchBtn: {
    position: "absolute",
    right: 16,
    top: "30%",
  },
  navBar: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    justifyContent: "space-around",
  },
  navTab: { paddingVertical: 10 },
  navTabText: { fontSize: 14, color: "#666" },
  navTabActive: { borderBottomWidth: 2, borderColor: "#ec7f13" },
  navTabTextActive: { color: "#ec7f13", fontWeight: "bold" },
  main: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  forumItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 1,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "#fde2c0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  iconText: { fontSize: 18, color: "#ec7f13" },
  forumTitle: { fontSize: 16, fontWeight: "bold" },
  forumDesc: { fontSize: 13, color: "#666" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  footerLink: { fontSize: 12, color: "#666", fontWeight: "600" },
  activeFooter: { color: "#ec7f13" },
});

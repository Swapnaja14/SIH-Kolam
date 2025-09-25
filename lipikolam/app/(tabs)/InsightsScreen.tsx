// InsightsScreen.js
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

export default function InsightsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="arrow-back" size={24} color="#221810" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kolam Insights</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Main */}
      <ScrollView style={styles.main} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Kolam Image */}
        <View style={styles.imageWrapper}>
          <ImageBackground
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcuVrzvwrE_S0UvgkAjMc9lLOKIstnsITJfSAGzjQEMLkt3A4CShCE1MZSvMN5ih2VKObD1vT390I_mddD7I1AuI2TDH8W4CgFLdMF2KS-8XCpCrJd9DKVXfw_20LFvmTSeDrgNwd4PZnhO5SmKO120nnmRvxhwSl5oJxuuFnPt_REER-Hzrll99jjTGasbNpjwEf-7Knn9H3bW32XX_JdxmHcUXVPKxLhvSeKdWzfGcz3UB6vYdK0F5vRBTzwSBXG-txNPZE6OO4D",
            }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {/* Insights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mathematical Insights</Text>
          <Text style={styles.sectionText}>
            This Kolam exhibits rotational symmetry of order 4, meaning it can
            be rotated by 90 degrees four times and still appear the same. The
            design also incorporates tessellations, where repeating geometric
            shapes fit together without gaps or overlaps.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Geometric Shapes</Text>
          <Text style={styles.sectionText}>
            The Kolam is composed of circles, polygons, and intricate curves.
            The central motif is a four-pointed star, formed by intersecting
            lines and curves. The outer border features a repeating pattern of
            interconnected circles and squares.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Symmetry Analysis</Text>
          <Text style={styles.sectionText}>
            The Kolam possesses four lines of reflectional symmetry, dividing it
            into four congruent quadrants. The design also demonstrates
            rotational symmetry of order 4, as it remains unchanged after
            rotations of 90, 180, and 270 degrees.
          </Text>
        </View>

        {/* Challenge */}
        <View style={styles.challengeBox}>
          <Text style={styles.sectionTitle}>Gamified Challenge</Text>
          <Text style={styles.sectionText}>
            Identify the symmetry axis: Can you trace the lines of reflectional
            symmetry on the Kolam? Tap on the design to highlight the symmetry
            axes.
          </Text>
          <TouchableOpacity style={styles.challengeButton}>
            <Text style={styles.challengeButtonText}>Start Challenge</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="upload" size={28} color="#ec6d13" />
          <Text style={styles.navTextActive}>Upload</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="photo-library" size={28} color="#888" />
          <Text style={styles.navText}>My Kolams</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="groups" size={28} color="#888" />
          <Text style={styles.navText}>Community</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="person" size={28} color="#888" />
          <Text style={styles.navText}>Profile</Text>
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
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#221810" },

  main: { flex: 1 },
  imageWrapper: { padding: 16 },
  image: { width: "100%", height: 220, borderRadius: 12, overflow: "hidden" },

  section: { paddingHorizontal: 16, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#221810", marginBottom: 6 },
  sectionText: { fontSize: 14, color: "#555", lineHeight: 20 },

  challengeBox: {
    backgroundColor: "rgba(236,109,19,0.1)",
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
  },
  challengeButton: {
    marginTop: 12,
    backgroundColor: "#ec6d13",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  challengeButtonText: { color: "#fff", fontWeight: "bold" },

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

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function KolamHubScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn}>
          <MaterialIcons name="arrow-back" size={24} color="#221910" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kolam Hub</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Upcoming Events */}
        <Text style={styles.sectionTitle}>Upcoming Events</Text>

        {/* Calendar Card */}
        <View style={styles.card}>
          <View style={styles.calendarHeader}>
            <TouchableOpacity>
              <MaterialIcons name="chevron-left" size={24} color="#221910" />
            </TouchableOpacity>
            <Text style={styles.calendarMonth}>October 2024</Text>
            <TouchableOpacity>
              <MaterialIcons name="chevron-right" size={24} color="#221910" />
            </TouchableOpacity>
          </View>

          {/* Calendar Days (static simplified) */}
          <View style={styles.calendarGrid}>
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <Text key={i} style={styles.calendarDay}>
                {d}
              </Text>
            ))}
          </View>
          <View style={styles.calendarGrid}>
            {[1, 2, 3, 4, 5, 6, 7].map((d) => (
              <TouchableOpacity
                key={d}
                style={[styles.dateBtn, d === 5 && styles.activeDate]}
              >
                <Text style={[styles.dateText, d === 5 && styles.activeDateText]}>
                  {d}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Events List */}
        <View style={styles.eventCard}>
          <MaterialIcons name="event" size={28} color="#ec7f13" />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.eventTitle}>Diwali Kolam Workshop</Text>
            <Text style={styles.eventSub}>October 26, 2024 · 10:00 AM</Text>
          </View>
        </View>

        <View style={styles.eventCard}>
          <MaterialIcons name="event" size={28} color="#ec7f13" />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.eventTitle}>Traditional Kolam Class</Text>
            <Text style={styles.eventSub}>November 15, 2024 · 2:00 PM</Text>
          </View>
        </View>

        {/* Seasonal Tie-ins */}
        <Text style={styles.sectionTitle}>Seasonal Tie-ins</Text>

        <View style={styles.seasonCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.seasonTag}>PONGAL</Text>
            <Text style={styles.seasonTitle}>Celebrate Pongal</Text>
            <Text style={styles.seasonDesc}>
              Learn unique designs for the harvest festival.
            </Text>
          </View>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBak5t50apFbwbpFWbUGeJJRifroQLZamyHfiel3OWnBpDByO33npdMN_kBE4I2x7mbFZtv24q37SEzTk3Bz8c7K-EfpF4UWxSDEUuO5OvsDcE05Jc5Zd8jth6dbAJJjeVA24tCqZPystM1mRfcmpXAeOt1WnIi_k0n3F9Yv15HqGxAPs0DqfcE1QrzsOAnu2b_y2M1k1qbdfqTGSLA0xNnRkjnASwdoytF7B1b_2Izcw0oQqgfT4NlbR29eXM8ARV7PAIWQK2T3w",
            }}
            style={styles.seasonImage}
          />
        </View>

        <View style={styles.seasonCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.seasonTag}>DIWALI</Text>
            <Text style={styles.seasonTitle}>Diwali Kolam Designs</Text>
            <Text style={styles.seasonDesc}>
              Create beautiful patterns for the festival of lights.
            </Text>
          </View>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_CFohKonUbOvneuVDwPyYi-v3VoYc9le-hpZi6sPwd_baME9cowuz8EQR9YpipzuDH8XtBHHbhMq7psLECFFVzYNSKYLJWDLeZpP45tZnxL0lHGQnuzTQO7nmf-nsl-GgYiQzGagswHOYx_SxBCkO0HUuWYGWam2RU4gMPuLuZ5dwzpQK6w6FN61nZTD6L2b1NBxIsvPminXlLDt1WUCJjfrUJB09lgkKrKmy2Fo2Fx6OJyr5QMUMxtaQMC8eS9nhbbmguQD4Xw",
            }}
            style={styles.seasonImage}
          />
        </View>
      </ScrollView>

      {/* Footer Nav */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="home" size={24} color="#ec7f13" />
          <Text style={[styles.navText, styles.navActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="add-box" size={24} color="#666" />
          <Text style={styles.navText}>Create</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="school" size={24} color="#666" />
          <Text style={styles.navText}>Learn</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="shopping-cart" size={24} color="#666" />
          <Text style={styles.navText}>Shop</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="groups" size={24} color="#666" />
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
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  iconBtn: { marginRight: 10 },
  headerTitle: { fontSize: 18, fontWeight: "bold", flex: 1, textAlign: "center" },
  scrollContent: { padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginVertical: 10 },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  calendarMonth: { fontWeight: "bold", fontSize: 16 },
  calendarGrid: { flexDirection: "row", justifyContent: "space-around" },
  calendarDay: { fontWeight: "bold", color: "#ec7f13" },
  dateBtn: { padding: 8, borderRadius: 20 },
  activeDate: { backgroundColor: "#ec7f13" },
  dateText: { fontSize: 14, color: "#221910" },
  activeDateText: { color: "#fff", fontWeight: "bold" },
  eventCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  eventTitle: { fontWeight: "bold", fontSize: 16 },
  eventSub: { color: "#666", fontSize: 13 },
  seasonCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  seasonTag: { color: "#ec7f13", fontSize: 12, fontWeight: "bold" },
  seasonTitle: { fontSize: 16, fontWeight: "bold" },
  seasonDesc: { fontSize: 13, color: "#666" },
  seasonImage: { width: 80, height: 80, borderRadius: 8, marginLeft: 10 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  navItem: { alignItems: "center" },
  navText: { fontSize: 12, color: "#666", marginTop: 2 },
  navActive: { color: "#ec7f13", fontWeight: "bold" },
});

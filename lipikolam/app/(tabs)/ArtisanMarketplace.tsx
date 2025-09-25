// KolamCraftScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  FlatList,
  Image,
} from "react-native";

const categories = ["All", "Art", "Textiles", "Home Decor"];

const products = [
  {
    title: "Kolam Art",
    desc: "Explore traditional Kolam designs on canvas, paper, and digital formats.",
    items: "100+ items",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAuVBWyABk3GHl1seYxQcU9DQMnslHuG69hjL3CjuQq48v7Eqq7Z2O8SjyKPo-zitlVsH1TCqUR5BzND_6xMV4pajz4Ery2CC9KzTgVmYYdFsyLymdlxPwA49uG5avpiT3jxVpL9z2Tr3Dij4DwdsZ2mviXhBWZpDXcOFv-5THfSjD2C1WaDBoHU3R3MOrZDdzkwbyexhZQMkTev58sSzB1PUdtEQOwXcC8BVFKhBlfRDbzzFZTEt9yLa_GSlhFCIGcj7caVIBMbQ",
  },
  {
    title: "Textiles",
    desc: "Discover Kolam patterns on sarees, scarves, and fabrics.",
    items: "50+ items",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCjxqI_jYWuKVU9EZkCBI4MK-gD4_tsDo4HO6voCrU3lwmpIK67aAYFc7inVXsjcXVcrASBz7jBKCkUmhK6AWPbt5lApYL8mZS9sku-ZCMy4t19S_wqmqCn-PkqvRBB42fKeOknuNN0v5jHPpTWRDD49lCCkoIs-EDvW1SRuQ3VxobUoA_Si8uSVaqfPyOJuiPTiLyLMR5h3ghwnv3S405RUrw9M4oVcMIVOINbQsAhzQkkfRHW7mtWLztXNv8bilqiZXTKEcV_PA",
  },
  {
    title: "Home Decor",
    desc: "Adorn your home with Kolam-inspired cushions, wall art, and tableware.",
    items: "75+ items",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuFwHADVz_BqR_h4hrNBoKBHNsstuKyxmQberh8er3DwfqXhGpc_8k1QzkS6-V0x33LlS66PoTAUB04_LFwuxu819-ZbDA25hjf91Vsdeq55-qjfo4jxzYzhwgofCHQLu_UHwkogMDGvu8YbGIvIh09J0lU6-ZJ3iZKkq5dabZQrpxU_wVem67H0HUCJygABwP6a5ePxdWka0mFMrwmK1wPvVDP0sflGnRWx3TK2tlT6URPw9by5FeFy5W7BUDd7XFoL-0KPOy8Q",
  },
];

const artisans = [
  {
    name: "Priya Sharma",
    role: "Kolam artist",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCEpa-4Y8vybi-Ml82_Q2AF1iFK_oP_XSk2jyl7reO3T4l2B-97cgYQT0EyL8MgwhNH6lIq6a3J7nh08QB47RazdTcl-iBGWI9rMzimblKxAih9X7MoOa9uUfTbsn0CpGecAoGlkra8haB2F2xaOCkeZAYt-zbiKUZUH3ExfcE6FbiNhbAjo7S255soaK0TL_1FaRVYKzJoiGrSHVITC0WejllzXkhGVgIZfoKoNMc91vswGCnpRWHK-QEaMoNnQcor2f4R8pZoMg",
  },
  {
    name: "Arjun Patel",
    role: "Textile designer",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7eskNzKVjY-qtGxklD6_3cU8LX6oVMFWv9kI6us5GLlHnTQ92-Pjs0BKYM85z49ChBewufdGsGdqP_X6AH6D3XZZq1IyU8kqVfNTNobvA1yxC3GUf3Yy39Zq3PFxiUhNWSl1NOhM30q3npnvz_trsGmfW9THYhJDx2XaYuHzsA8y_tNw5EJ06DdkYN3uK81IYB1sWde5FZddXVnKJKOqVH-aPlP49cIrkCZkKQnfSrepWT1tqDBmtpK77q_rw8wNwtgVIwBTmdA",
  },
  {
    name: "Meera Iyer",
    role: "Home decor specialist",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuChk1FH0IIJifDeLDM5OHANNzODV-S-HWTgxDPdPAAceIswqbm_h8h3kR7Ox-fTO29tuKr9TK6VrLId7N6XKFuOTtQ-YA83lgKrALoTXpyuEbeorjdKeyKYyAQQLNGhiwVh1TheQpT44jyeoNv9twjRK8c9sHmREWI7b-JKXPjl4VF62oyGXxpvR2UQI5xX3YoC57xQbKHQAk6GtNHwxYk3yQyEn2FNBMuP6wBXcj0t4N_Uza5A-BDLeGdR4Yw_r0-Pl8XB1zNFqw",
  },
];

export default function KolamCraftScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>KolamCraft</Text>
      </View>

      <ScrollView>
        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
          {categories.map((c, i) => (
            <Text key={i} style={[styles.category, i === 0 && styles.activeCategory]}>
              {c}
            </Text>
          ))}
        </ScrollView>

        {/* Search */}
        <View style={styles.searchBox}>
          <TextInput placeholder="Search for products" style={styles.searchInput} />
        </View>

        {/* Products */}
        {products.map((p, i) => (
          <View key={i} style={styles.card}>
            <ImageBackground source={{ uri: p.image }} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{p.title}</Text>
              <Text style={styles.cardDesc}>{p.desc}</Text>
              <Text style={styles.cardItems}>{p.items}</Text>
            </View>
          </View>
        ))}

        {/* Festival Discount */}
        <ImageBackground
          source={{
            uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuClGB2WXHk-m9J5rhdEEQBz6UcbbKqKMTvlnPYT2eI3TchD2_RiIwq7uMS2aiNht3GVwv_UkVixgk3tQW8rspopcn62fRtZVJoJtuHnwuPWZbMzEBygkyMhKto6P_8ZITECFIx0qMgmvbFtPyY4H8B5lnoNeUxZyciRYXejXYy5BbaWnDLcQdp3elMD5vVDx8JcTEwkwuHKlurH5TbTnEPWKX44wOq1u8p1Ze1sqwUOB91sdYDSqfC5HW3CrZFpgSJlC7jzdUBtyg",
          }}
          style={styles.discountBanner}
        >
          <Text style={styles.discountTitle}>Diwali Special</Text>
          <Text style={styles.discountText}>20% off on all products</Text>
        </ImageBackground>

        {/* Featured Artisans */}
        <Text style={styles.sectionTitle}>Featured Artisans</Text>
        <FlatList
          horizontal
          data={artisans}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, i) => i.toString()}
          renderItem={({ item }) => (
            <View style={styles.artisan}>
              <Image source={{ uri: item.image }} style={styles.artisanImage} />
              <Text style={styles.artisanName}>{item.name}</Text>
              <Text style={styles.artisanRole}>{item.role}</Text>
            </View>
          )}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f7f6" },
  header: {
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
  },
  title: { fontSize: 20, fontWeight: "bold" },
  categoryRow: { paddingHorizontal: 16, marginVertical: 8 },
  category: { marginRight: 16, fontSize: 14, color: "#666" },
  activeCategory: { color: "#ec7f13", fontWeight: "bold" },
  searchBox: { paddingHorizontal: 16, marginBottom: 16 },
  searchInput: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 20,
    fontSize: 14,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 2,
  },
  cardImage: { height: 160, width: "100%" },
  cardContent: { padding: 12 },
  cardTitle: { fontSize: 16, fontWeight: "bold" },
  cardDesc: { fontSize: 13, color: "#555", marginTop: 4 },
  cardItems: { fontSize: 12, color: "#ec7f13", marginTop: 6 },
  discountBanner: {
    height: 150,
    margin: 16,
    borderRadius: 12,
    padding: 16,
    justifyContent: "flex-end",
  },
  discountTitle: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  discountText: { fontSize: 14, color: "#fff" },
  sectionTitle: { fontSize: 18, fontWeight: "bold", margin: 16 },
  artisan: { alignItems: "center", marginRight: 16 },
  artisanImage: { width: 80, height: 80, borderRadius: 40 },
  artisanName: { marginTop: 8, fontWeight: "600" },
  artisanRole: { fontSize: 12, color: "#555" },
});

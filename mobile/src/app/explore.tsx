import { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import VideoFeed from "@/features/videos/components/VideoFeed";

export default function ExploreScreen() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <ThemedText type="title">Explore</ThemedText>

          <ThemedText themeColor="textSecondary">
            Discover the RawReel community
          </ThemedText>

          <View style={styles.searchContainer}>
  <TextInput
    style={styles.searchInput}
    placeholder="Search videos or creators..."
    placeholderTextColor="#9CA3AF"
    value={searchTerm}
    onChangeText={setSearchTerm}
    autoCapitalize="none"
    returnKeyType="search"
  />

  {searchTerm.length > 0 && (
    <Pressable
      onPress={() => setSearchTerm("")}
      style={styles.clearButton}
    >
      <ThemedText style={styles.clearText}>×</ThemedText>
    </Pressable>
  )}
</View>
        </View>

        <View style={styles.feed}>
          <VideoFeed searchTerm={searchTerm} />
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 10,
  },
  searchInput: {
    height: 48,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  feed: {
    flex: 1,
  },
  searchContainer: {
  position: "relative",
  justifyContent: "center",
},

clearButton: {
  position: "absolute",
  right: 12,
  padding: 6,
},

clearText: {
  color: "#6B7280",
  fontSize: 24,
  fontWeight: "600",
},
});

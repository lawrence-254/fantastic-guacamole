import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    borderRadius: 18,
    marginBottom: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 3,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  thumbnail: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#E5E7EB",
  },

  thumbnailPlaceholder: {
    width: "100%",
    aspectRatio: 16 / 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0B6B43",
  },

  details: {
    padding: 18,
    gap: 10,
  },
  title: {
  color: "#111827",
  fontSize: 20,
  fontWeight: "700",
},

creatorRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 10,
},

avatar: {
  width: 42,
  height: 42,
  borderRadius: 21,
},

avatarFallback: {
  width: 42,
  height: 42,
  borderRadius: 21,
  backgroundColor: "#0B6B43",
  alignItems: "center",
  justifyContent: "center",
},

creatorInfo: {
  flex: 1,
},

creatorName: {
  color: "#0B6B43",
  fontWeight: "600",
},

username: {
  color: "#6B7280",
  fontSize: 13,
},

postedAt: {
  color: "#9CA3AF",
  fontSize: 12,
},

description: {
  color: "#374151",
  lineHeight: 21,
},
});

export default styles;
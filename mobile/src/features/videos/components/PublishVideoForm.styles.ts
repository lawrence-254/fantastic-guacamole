import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 18,
    backgroundColor: "#F9FAFB",
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: "#111827",
    backgroundColor: "#FFFFFF",
    fontSize: 15,
  },
  description: {
    minHeight: 130,
    textAlignVertical: "top",
  },
  secondaryButton: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#0B6B43",
    borderStyle: "dashed",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#F0FDF4",
  },
  secondaryButtonText: {
    color: "#0B6B43",
    fontWeight: "700",
    fontSize: 15,
  },
  fileName: {
    color: "#374151",
    fontSize: 14,
    padding: 12,
    backgroundColor: "#ECFDF5",
    borderRadius: 8,
  },
  error: {
    color: "#B91C1C",
    fontSize: 14,
  },
  button: {
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0B6B43",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
  header: {
  gap: 6,
  marginBottom: 8,
},

subtitle: {
  color: "#6B7280",
  fontSize: 14,
  lineHeight: 21,
},
});

export default styles;
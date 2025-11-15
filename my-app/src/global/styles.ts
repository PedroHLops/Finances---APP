// styles.js
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 40,
        backgroundColor: "#fff",
    },
    footer: {
        position: "absolute",
        bottom: 20,
        alignItems: "center",
    },
    footerText: {
        color: "#969696ff", // 🔹 cor aplicada no texto, não na View
        fontSize: 14,
        fontWeight: "500",
    },
});

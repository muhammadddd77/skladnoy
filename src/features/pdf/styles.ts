import path from "path";
import { Font, StyleSheet } from "@react-pdf/renderer";

const folder = path.join(process.cwd(), "src/features/pdf");

Font.register({
  family: "Onest",
  fonts: [
    { src: path.join(folder, "Onest-Regular.ttf") },
    { src: path.join(folder, "Onest-SemiBold.ttf"), fontWeight: 600 },
  ],
});

Font.registerHyphenationCallback((word) => word.match(/.{1,20}/g) || []);

export const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: "Onest", fontSize: 10, color: "#14181c" },
  labels: { flexDirection: "row", flexWrap: "wrap", alignContent: "flex-start", padding: 24, fontFamily: "Onest", fontSize: 9, color: "#14181c" },
  label: { flexDirection: "row", alignItems: "center", gap: 4, width: "33.33%", height: 99, paddingRight: 8, border: "0.5 dashed #b9c1c7" },
  qr: { width: 84, height: 84 },
  top: { flexDirection: "row", justifyContent: "space-between", paddingBottom: 12, borderBottom: "2 solid #cf8a35" },
  title: { marginTop: 24, marginBottom: 16, fontSize: 20, fontWeight: 600 },
  head: { flexDirection: "row", gap: 10, paddingBottom: 6, borderBottom: "1 solid #14181c", color: "#5b6670" },
  row: { flexDirection: "row", gap: 10, paddingVertical: 8, borderBottom: "1 solid #d9dee2" },
  name: { flex: 1 },
  cell: { width: 80, textAlign: "right" },
  totals: { width: 240, marginTop: 20, marginLeft: "auto" },
  total: { flexDirection: "row", justifyContent: "space-between", gap: 16, paddingVertical: 5 },
  bold: { fontWeight: 600 },
  gray: { marginBottom: 2, color: "#5b6670" },
  sides: { flexDirection: "row", gap: 24, marginBottom: 24 },
  signs: { flexDirection: "row", gap: 40, marginTop: 60 },
  sign: { flex: 1, paddingTop: 6, borderTop: "1 solid #5b6670", color: "#5b6670" },
});

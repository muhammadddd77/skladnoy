import { Document, Page, Path, Svg, Text, View } from "@react-pdf/renderer";
import type { Product } from "../../shared/api/types";
import { взятьQr } from "../../shared/lib/getQr";
import { styles } from "./styles";

function Label({ product }: { product: Product }) {
  const { path, size } = взятьQr(product.code);

  return (
    <View style={styles.label} wrap={false}>
      <Svg viewBox={"0 0 " + size + " " + size} style={styles.qr}><Path d={path} fill="#000000" /></Svg>
      <View style={styles.name}>
        <Text style={styles.bold}>{product.name}</Text>
        {product.color && <Text>{product.color}</Text>}
        <Text style={styles.gray}>{product.code}</Text>
      </View>
    </View>
  );
}

export default function LabelsPdf({ products }: { products: Product[] }) {
  return (
    <Document title="Наклейки с QR">
      <Page size="A4" style={styles.labels}>
        {products.map((product, index) => <Label key={index} product={product} />)}
      </Page>
    </Document>
  );
}

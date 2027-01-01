import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { ReceiptDetails } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import { styles } from "./styles";

export default function ReceiptPdf({ receipt }: { receipt: ReceiptDetails }) {
  return (
    <Document title={"Приход " + receipt.number}>
      <Page size="A4" style={styles.page}>
        <View style={styles.top}>
          <Text style={styles.bold}>Склад и продажи</Text>
          <Text>{показатьДату(receipt.date)}</Text>
        </View>

        <Text style={styles.title}>Приход {receipt.number}</Text>

        <View style={styles.head}>
          <Text style={styles.name}>Товар</Text>
          <Text style={styles.cell}>Партия</Text>
          <Text style={styles.cell}>Пришло</Text>
          <Text style={styles.cell}>Закупка</Text>
          <Text style={styles.cell}>Реальная цена</Text>
        </View>

        {receipt.batches.map((batch) => (
          <View key={batch.id} style={styles.row} wrap={false}>
            <Text style={styles.name}>{batch.product.name}</Text>
            <Text style={styles.cell}>{batch.number}</Text>
            <Text style={styles.cell}>{показатьКоличество(batch.quantity)}</Text>
            <Text style={styles.cell}>{показатьДеньги(batch.purchasePrice)}</Text>
            <Text style={[styles.cell, styles.bold]}>{показатьДеньги(batch.unitCost)}</Text>
          </View>
        ))}

        <View style={styles.totals}>
          <View style={styles.total}>
            <Text>Закупка</Text>
            <Text>{показатьДеньги(receipt.purchaseTotal)}</Text>
          </View>
          {receipt.expenses.map((item, index) => (
            <View key={index} style={styles.total}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{показатьДеньги(item.amount)}</Text>
            </View>
          ))}
          <View style={[styles.total, styles.bold]}>
            <Text>Себестоимость</Text>
            <Text>{показатьДеньги(receipt.total)}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

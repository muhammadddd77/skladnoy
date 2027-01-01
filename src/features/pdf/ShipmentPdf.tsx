import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { ShipmentDetails, Wholesaler } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import { styles } from "./styles";

type Props = {
  shipment: ShipmentDetails;
  wholesaler?: Wholesaler;
};

export default function ShipmentPdf({ shipment, wholesaler }: Props) {
  return (
    <Document title={"Накладная " + shipment.number}>
      <Page size="A4" style={styles.page}>
        <View style={styles.top}>
          <Text style={styles.bold}>Склад и продажи</Text>
          <Text>{показатьДату(shipment.createdAt)}</Text>
        </View>

        <Text style={styles.title}>Накладная {shipment.number}</Text>

        <View style={styles.sides}>
          <View style={styles.name}>
            <Text style={styles.gray}>Откуда</Text>
            <Text>Склад</Text>
          </View>
          <View style={styles.name}>
            <Text style={styles.gray}>Кому</Text>
            <Text>{shipment.recipient.name}</Text>
            {wholesaler?.shopName && <Text>{wholesaler.shopName}</Text>}
            {wholesaler && <Text>{wholesaler.phone}</Text>}
          </View>
        </View>

        <View style={styles.head}>
          <Text style={styles.name}>Товар</Text>
          <Text style={styles.cell}>Кол-во</Text>
          <Text style={styles.cell}>Цена</Text>
          <Text style={styles.cell}>Сумма</Text>
        </View>

        {shipment.items.map((item) => (
          <View key={item.product.id} style={styles.row} wrap={false}>
            <Text style={styles.name}>{item.product.name}</Text>
            <Text style={styles.cell}>{показатьКоличество(item.quantity)}</Text>
            <Text style={styles.cell}>{показатьДеньги(item.price)}</Text>
            <Text style={styles.cell}>{показатьДеньги(item.sum)}</Text>
          </View>
        ))}

        <View wrap={false}>
          <View style={styles.totals}>
            <View style={[styles.total, styles.bold]}>
              <Text>Итого</Text>
              <Text>{показатьДеньги(shipment.total)}</Text>
            </View>
          </View>

          <View style={styles.signs}>
            <Text style={styles.sign}>Отпустил</Text>
            <Text style={styles.sign}>Получил</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

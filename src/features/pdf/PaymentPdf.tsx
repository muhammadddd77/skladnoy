import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { Wholesaler } from "../../shared/api/types";
import { показатьДату, показатьДеньги } from "../../shared/lib/format";
import { styles } from "./styles";

type Props = {
  wholesaler: Wholesaler;
  date: string;
  sum: number;
  debt: number;
};

export default function PaymentPdf({ wholesaler, date, sum, debt }: Props) {
  return (
    <Document title="Квитанция об оплате">
      <Page size="A4" style={styles.page}>
        <View style={styles.top}>
          <Text style={styles.bold}>Склад и продажи</Text>
          <Text>{показатьДату(date)}</Text>
        </View>

        <Text style={styles.title}>Квитанция об оплате</Text>

        <View style={styles.sides}>
          <View style={styles.name}>
            <Text style={styles.gray}>От кого</Text>
            <Text>{wholesaler.name}</Text>
            {wholesaler.shopName && <Text>{wholesaler.shopName}</Text>}
            <Text>{wholesaler.phone}</Text>
          </View>
          <View style={styles.name}>
            <Text style={styles.gray}>Кому</Text>
            <Text>Склад</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.name}>Долг до оплаты</Text>
          <Text>{показатьДеньги(debt + sum)}</Text>
        </View>
        <View style={[styles.row, styles.bold]}>
          <Text style={styles.name}>Оплачено</Text>
          <Text>{показатьДеньги(sum)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.name}>Осталось заплатить</Text>
          <Text>{показатьДеньги(debt)}</Text>
        </View>

        <View style={styles.signs}>
          <Text style={styles.sign}>Оплатил</Text>
          <Text style={styles.sign}>Получил</Text>
        </View>
      </Page>
    </Document>
  );
}

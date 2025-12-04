import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>uula</Text>
        <Text style={styles.subHeaderText}>20</Text>
      </View>

      {/* ----------- PRODUCT LIST ----------- */}

      {/* สินค้าชิ้นที่ 1 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>iPhone 15 Pro</Text>
        <Text style={styles.productPrice}>฿39,900</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 2 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>MacBook Air M2</Text>
        <Text style={styles.productPrice}>฿42,900</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 3 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>AirPods Pro</Text>
        <Text style={styles.productPrice}>฿8,990</Text>
        <Text style={styles.productDescription}>ann</Text>
      </View>

      {/* สินค้าชิ้นที่ 4 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Apple Watch Series 9</Text>
        <Text style={styles.productPrice}>฿13,900</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 5 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Canon EOS R5</Text>
        <Text style={styles.productPrice}>฿129,900</Text>
        <Text style={styles.productDescription}>nafas Full Frame</Text>
      </View>

      {/* สินค้าชิ้นที่ 6 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>PlayStation 5</Text>
        <Text style={styles.productPrice}>฿17,990</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 7 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Samsung QLED TV 65"</Text>
        <Text style={styles.productPrice}>฿45,990</Text>
        <Text style={styles.productDescription}>4K HDR</Text>
      </View>

      {/* สินค้าชิ้นที่ 8 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Logitech MX Master 3S</Text>
        <Text style={styles.productPrice}>฿3,490</Text>
        <Text style={styles.productDescription}>n</Text>
      </View>

      {/* สินค้าชิ้นที่ 9 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Keychron K8 Pro</Text>
        <Text style={styles.productPrice}>฿4,290</Text>
        <Text style={styles.productDescription}>fumma</Text>
      </View>

      {/* สินค้าชิ้นที่ 10 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Anker PowerBank 20000mAh</Text>
        <Text style={styles.productPrice}>฿1,890</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 11 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Peak Design Backpack</Text>
        <Text style={styles.productPrice}>฿8,990</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 12 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Dell UltraSharp Monitor 27"</Text>
        <Text style={styles.productPrice}>฿15,990</Text>
        <Text style={styles.productDescription}>4K IPS</Text>
      </View>

      {/* สินค้าชิ้นที่ 13 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Blue Yeti Microphone</Text>
        <Text style={styles.productPrice}>฿4,590</Text>
        <Text style={styles.productDescription}>USB mic</Text>
      </View>

      {/* สินค้าชิ้นที่ 14 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>JBL Flip 6</Text>
        <Text style={styles.productPrice}>฿3,990</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 15 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Philips Hue Bulb</Text>
        <Text style={styles.productPrice}>฿1,290</Text>
        <Text style={styles.productDescription}>RGB Smart Bulb</Text>
      </View>

      {/* สินค้าชิ้นที่ 16 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Nike Air Zoom Pegasus</Text>
        <Text style={styles.productPrice}>฿4,500</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 17 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Kindle Paperwhite</Text>
        <Text style={styles.productPrice}>฿4,990</Text>
        <Text style={styles.productDescription}>nun</Text>
      </View>

      {/* สินค้าชิ้นที่ 18 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Nespresso Machine</Text>
        <Text style={styles.productPrice}>฿6,990</Text>
        <Text style={styles.productDescription}></Text>
      </View>

      {/* สินค้าชิ้นที่ 19 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Samsonite Luggage</Text>
        <Text style={styles.productPrice}>฿8,500</Text>
        <Text style={styles.productDescription}>28"</Text>
      </View>

      {/* สินค้าชิ้นที่ 20 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}><Text style={styles.imagePlaceholder}></Text></View>
        <Text style={styles.productName}>Dyson Air Purifier</Text>
        <Text style={styles.productPrice}>฿19,900</Text>
        <Text style={styles.productDescription}>untaanan</Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}></Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    alignItems: 'center',
    marginBottom: 10
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff'
  },
  subHeaderText: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5
  },
  productCard: {
    backgroundColor: '#ffffff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  imageBox: {
    width: '100%',
    height: 150,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10
  },
  imagePlaceholder: {
    fontSize: 60,
    color: '#bbb'
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 5
  },
  productDescription: {
    fontSize: 14,
    color: '#666666'
  },
  footer: {
    backgroundColor: '#333333',
    padding: 20,
    alignItems: 'center',
    marginTop: 10
  },
  footerText: {
    fontSize: 14,
    color: '#ffffff'
  }
});

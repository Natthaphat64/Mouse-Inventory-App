import { Stack } from 'expo-router'; // นำเข้า Stack เพื่อเปิดตัวควบคุมหน้าจอ
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

// 1. ข้อมูลเมาส์สำหรับแสดงผลในคลังสินค้า (ปรับโทนรูปภาพและรายละเอียดเล็กน้อย)
const products = [
  {
    id: '1',
    name: 'Logitech G Pro X Superlight 2',
    stock: 12,
    category: 'Gaming Mouse',
    location: '3 stores',
    status: 'Active',
    imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=150&auto=format&fit=crop&q=60'
  },
  {
    id: '2',
    name: 'Razer DeathAdder V3 Pro',
    stock: 8,
    category: 'Ergonomic Mouse',
    location: '2 stores',
    status: 'Active',
    imageUrl: 'https://m.media-amazon.com/images/I/514G5ZEPm9L.jpg'
  },
  {
    id: '3',
    name: 'ZOWIE EC2-CW Wireless',
    stock: 5,
    category: 'Esports Mouse',
    location: '1 store',
    status: 'Active',
    imageUrl: 'https://www.benq.eu/content/dam/zowie/en/product/mouse/wirelss/ec2-cw/01-ec2-cw-top.png'
  },
];

const ProductHeader = () => {
  return (
    <View style={styles.headerWrapper}>
      {/* Top Header Row */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Products</Text>
        <TouchableOpacity style={styles.profileButton}>
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Search and Filter Row */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products....."
            placeholderTextColor="#64748B"
            editable={false}
          />
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Add Product</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Filter ⚡</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function ProductsScreen() {
  return (
    <View style={styles.webContainer}>
      {/* 🔮 เพิ่มตรงนี้เพื่อลบแถบ "Expo Starter" ด้านบนออกอย่างเด็ดขาด */}
      <Stack.Screen options={{ headerShown: false }} />
      
      <SafeAreaView style={styles.phoneContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#1E293B" />
        
        {/* ส่วนหัวแอป */}
        <ProductHeader />

        {/* รายการสินค้าเมาส์ */}
        <ScrollView style={styles.productsList} showsVerticalScrollIndicator={false}>
          {products.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.productCardInner}>
                <Image
                  source={{ uri: product.imageUrl }}
                  style={styles.productImage}
                  resizeMode="cover"
                />
                <View style={styles.productDetails}>
                  <Text style={styles.stockText}>Stock: {product.stock} in stock</Text>
                  <Text style={styles.categoryText}>Category: {product.category}</Text>
                  <Text style={styles.locationText}>Location: {product.location}</Text>
                </View>
                <View style={styles.productActions}>
                  <TouchableOpacity style={styles.statusButton}>
                    <Text style={styles.statusText}>{product.status}</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <Text style={styles.productName}>{product.name}</Text>
            </View>
          ))}
          <View style={{ height: 40 }} />
        </ScrollView>

        {/* เมนูด้านล่างสุด */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🏠</Text>
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>➕</Text>
            <Text style={styles.navText}>Add</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={[styles.navIcon, { color: '#A78BFA' }]}>🖱️</Text>
            <Text style={[styles.navText, { color: '#A78BFA', fontWeight: '600' }]}>Products</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📂</Text>
            <Text style={styles.navText}>Categories</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  // ปรับพื้นหลังรอบข้างให้มืดเข้ากับหน้าจอหลัก
  webContainer: {
    flex: 1,
    backgroundColor: '#0F172A', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  // เปลี่ยนแอปด้านในให้เป็นพื้นหลังสีดำ/เทาเข้ม (Dark Mode)
  phoneContainer: {
    width: '100%',
    maxWidth: 450, 
    height: '100%',
    maxHeight: 850,
    backgroundColor: '#0F172A', // สีพื้นหลังหลักแอป
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  headerWrapper: {
    backgroundColor: '#1E293B', // หัวข้อแอปสีเทาเข้ม
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  menuButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 22,
    color: '#F8FAFC',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F8FAFC',
  },
  profileButton: {
    width: 32,
    height: 32,
    backgroundColor: '#8B5CF6', 
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    fontSize: 14,
    color: 'white',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#334155', // กล่องค้นหาสีเข้มขึ้น
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    height: 36,
    fontSize: 14,
    color: '#F8FAFC',
  },
  addButton: {
    backgroundColor: '#8B5CF6', 
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 10,
  },
  addButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  filterButton: {
    paddingVertical: 10,
  },
  filterText: {
    color: '#A78BFA',
    fontSize: 13,
    fontWeight: '600',
  },
  productsList: {
    flex: 1,
    padding: 20,
  },
  productCard: {
    backgroundColor: '#1E293B', // การ์ดสินค้าสีเทาเข้ม ตัดกับพื้นหลังแอป
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  productCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  productImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#334155',
  },
  productDetails: {
    flex: 1,
    paddingHorizontal: 12,
  },
  stockText: {
    fontSize: 13,
    color: '#CBD5E1',
    marginBottom: 2,
  },
  categoryText: {
    fontSize: 13,
    color: '#CBD5E1',
    marginBottom: 2,
  },
  locationText: {
    fontSize: 13,
    color: '#94A3B8',
  },
  productActions: {
    justifyContent: 'center',
  },
  statusButton: {
    backgroundColor: '#8B5CF6', 
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginTop: 4,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#1E293B', // เมนูด้านล่างสีเข้ม
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 22,
    marginBottom: 2,
  },
  navText: {
    fontSize: 12,
    color: '#94A3B8',
  },
});
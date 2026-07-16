import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  dpi: string;
  connection: string;
  stock: number;
  stock_text: string;
  category: string;
  location_count: number;
  location_text: string;
  badge_status: string;
  image_url: string;
};

type FilterStatus = 'All' | 'Active' | 'Low in stock';

const PRODUCTS_URL =
  'https://raw.githubusercontent.com/Natthaphat64/Mouse-Inventory-App/refs/heads/main/products.json';

export default function ProductsScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] =
    useState<FilterStatus>('All');
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadProducts = async () => {
    try {
      setLoading(true);
      setErrorMessage('');

      const response = await fetch(PRODUCTS_URL);

      if (!response.ok) {
        throw new Error('Cannot load products');
      }

      const data: Product[] = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
      setErrorMessage('Cannot load products from GitHub');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const keyword = searchText.toLowerCase().trim();

    return products.filter((product) => {
      const matchSearch =
        product.name.toLowerCase().includes(keyword) ||
        product.brand.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword);

      const matchFilter =
        filterStatus === 'All' ||
        product.badge_status === filterStatus;

      return matchSearch && matchFilter;
    });
  }, [products, searchText, filterStatus]);

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStockCount = products.filter(
    (product) =>
      product.badge_status === 'Low in stock' ||
      product.stock <= 3
  ).length;

  const changeFilter = () => {
    if (filterStatus === 'All') {
      setFilterStatus('Active');
    } else if (filterStatus === 'Active') {
      setFilterStatus('Low in stock');
    } else {
      setFilterStatus('All');
    }
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const isLowStock =
      item.badge_status === 'Low in stock' ||
      item.stock <= 3;

    return (
      <View style={styles.productCard}>
        <Image
          source={{ uri: item.image_url }}
          style={styles.productImage}
          resizeMode="contain"
        />

        <View style={styles.productContent}>
          <View style={styles.topRow}>
            <Text style={styles.category}>
              {item.category.toUpperCase()}
            </Text>

            <View
              style={[
                styles.statusBadge,
                isLowStock
                  ? styles.lowStockBadge
                  : styles.activeBadge,
              ]}
            >
              <Text style={styles.statusText}>
                {item.badge_status}
              </Text>
            </View>
          </View>

          <Text style={styles.productName}>
            {item.name}
          </Text>

          <Text style={styles.brand}>
            Brand: {item.brand}
          </Text>

          <Text style={styles.price}>
            ฿{item.price.toLocaleString()}
          </Text>

          <View style={styles.detailGrid}>
            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>DPI</Text>
              <Text style={styles.detailValue}>
                {item.dpi}
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Connection
              </Text>
              <Text style={styles.detailValue}>
                {item.connection}
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>Stock</Text>
              <Text
                style={[
                  styles.detailValue,
                  isLowStock && styles.lowStockText,
                ]}
              >
                {item.stock_text}
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Location
              </Text>
              <Text style={styles.detailValue}>
                {item.location_text}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.webBackground}>
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="#111827"
        />

        <View style={styles.header}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>

          <View style={styles.titleArea}>
            <Text style={styles.title}>
              Mouse Inventory
            </Text>
            <Text style={styles.subtitle}>
              Product Management
            </Text>
          </View>

          <TouchableOpacity style={styles.profileButton}>
            <Text>👤</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionSection}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>

            <TextInput
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search name, brand or category"
              placeholderTextColor="#94A3B8"
            />

            {searchText !== '' && (
              <TouchableOpacity
                onPress={() => setSearchText('')}
              >
                <Text style={styles.clearButton}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.addButton}>
              <Text style={styles.addButtonText}>
                ＋ Add Product
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.filterButton}
              onPress={changeFilter}
            >
              <Text style={styles.filterButtonText}>
                Filter: {filterStatus}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>
              {products.length}
            </Text>
            <Text style={styles.summaryLabel}>
              Products
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>
              {totalStock}
            </Text>
            <Text style={styles.summaryLabel}>
              Total Stock
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.warningNumber}>
              {lowStockCount}
            </Text>
            <Text style={styles.summaryLabel}>
              Low Stock
            </Text>
          </View>
        </View>

        <View style={styles.listArea}>
          {loading ? (
            <View style={styles.centerBox}>
              <ActivityIndicator
                size="large"
                color="#8B5CF6"
              />
              <Text style={styles.messageText}>
                Loading products from GitHub...
              </Text>
            </View>
          ) : errorMessage !== '' ? (
            <View style={styles.centerBox}>
              <Text style={styles.errorText}>
                {errorMessage}
              </Text>

              <TouchableOpacity
                style={styles.retryButton}
                onPress={loadProducts}
              >
                <Text style={styles.retryButtonText}>
                  Try Again
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <FlatList
              data={filteredProducts}
              renderItem={renderProduct}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.productList}
              ListEmptyComponent={
                <View style={styles.centerBox}>
                  <Text style={styles.messageText}>
                    Product not found
                  </Text>
                </View>
              }
            />
          )}
        </View>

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
            <Text style={styles.activeNavIcon}>🖱️</Text>
            <Text style={styles.activeNavText}>
              Products
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📂</Text>
            <Text style={styles.navText}>
              Categories
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  webBackground: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
  },

  container: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    backgroundColor: '#0F172A',
  },

  header: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },

  iconButton: {
    width: 40,
    alignItems: 'center',
  },

  menuIcon: {
    color: '#FFFFFF',
    fontSize: 23,
  },

  titleArea: {
    flex: 1,
    alignItems: 'center',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },

  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionSection: {
    backgroundColor: '#111827',
    paddingHorizontal: 18,
    paddingBottom: 15,
  },

  searchBox: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 10,
    paddingHorizontal: 12,
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
  },

  clearButton: {
    color: '#CBD5E1',
    padding: 5,
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 11,
  },

  addButton: {
    flex: 1,
    height: 41,
    backgroundColor: '#8B5CF6',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  filterButton: {
    flex: 1,
    height: 41,
    backgroundColor: '#1E293B',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 6,
  },

  filterButtonText: {
    color: '#C4B5FD',
    fontWeight: '600',
    fontSize: 12,
  },

  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 10,
    marginHorizontal: 4,
  },

  summaryNumber: {
    color: '#A78BFA',
    fontSize: 21,
    fontWeight: 'bold',
  },

  warningNumber: {
    color: '#FB923C',
    fontSize: 21,
    fontWeight: 'bold',
  },

  summaryLabel: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 2,
  },

  listArea: {
    flex: 1,
  },

  productList: {
    paddingHorizontal: 17,
    paddingBottom: 20,
  },

  productCard: {
    backgroundColor: '#1E293B',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#334155',
  },

  productImage: {
    width: '100%',
    height: 190,
    backgroundColor: '#FFFFFF',
  },

  productContent: {
    padding: 15,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  category: {
    color: '#A78BFA',
    fontSize: 10,
    fontWeight: 'bold',
  },

  statusBadge: {
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  activeBadge: {
    backgroundColor: '#166534',
  },

  lowStockBadge: {
    backgroundColor: '#9A3412',
  },

  statusText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },

  productName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 9,
  },

  brand: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 6,
  },

  price: {
    color: '#C4B5FD',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 7,
  },

  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 14,
  },

  detailBox: {
    width: '48%',
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },

  detailLabel: {
    color: '#64748B',
    fontSize: 10,
  },

  detailValue: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 3,
  },

  lowStockText: {
    color: '#FB923C',
  },

  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  messageText: {
    color: '#CBD5E1',
    marginTop: 12,
  },

  errorText: {
    color: '#FCA5A5',
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: '#8B5CF6',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 14,
  },

  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  bottomNav: {
    height: 66,
    flexDirection: 'row',
    backgroundColor: '#111827',
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navIcon: {
    fontSize: 18,
    opacity: 0.6,
  },

  navText: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 3,
  },

  activeNavIcon: {
    fontSize: 20,
  },

  activeNavText: {
    color: '#C4B5FD',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 3,
  },
});
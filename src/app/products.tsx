import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type ApiProduct = {
  id: number;
  name: string;
  brand: string | null;
  model: string | null;
  price: string | number;
  stock: string | number;
  description: string | null;
  image_url: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

type ProductsApiResponse = {
  success: boolean;
  products: ApiProduct[];
  message?: string;
};

type Product = {
  id: string;
  name: string;
  brand: string;
  model: string;
  price: number;
  stock: number;
  description: string;
  imageUrl: string;
  status: string;
};

type FilterStatus = 'All' | 'Available' | 'Low in stock';

const PRODUCTS_URL =
  'http://119.59.102.161:3016/api/products';

export default function ProductsScreen() {
  const router = useRouter();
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
        throw new Error(
          `Cannot load products: HTTP ${response.status}`,
        );
      }

      const result: ProductsApiResponse =
  await response.json();

if (!result.success || !Array.isArray(result.products)) {
  throw new Error(
    result.message || 'Invalid API response',
  );
}

const mappedProducts: Product[] = result.products.map(
        (item) => ({
          id: String(item.id),
          name: item.name,
          brand: item.brand || 'Unknown brand',
          model: item.model || '-',
          price: Number(item.price) || 0,
          stock: Number(item.stock) || 0,
          description:
            item.description || 'No description',
          imageUrl: item.image_url || '',
          status: item.status || 'available',
        }),
      );

      setProducts(mappedProducts);
    } catch (error) {
      console.log('Load products error:', error);

      setErrorMessage(
        'Cannot load products from Cloud Server',
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: string, name: string) => {
    try {
      const response = await fetch(`${PRODUCTS_URL}/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Failed to delete product',
        );
      }

      if (Platform.OS === 'web') {
        window.alert(`"${name}" deleted successfully`);
      } else {
        Alert.alert(
          'Success',
          'Product deleted successfully',
        );
      }

      await loadProducts();
    } catch (error) {
      console.log('Delete product error:', error);

      if (Platform.OS === 'web') {
        window.alert(
          'Cannot delete product from Cloud Server',
        );
      } else {
        Alert.alert(
          'Error',
          'Cannot delete product from Cloud Server',
        );
      }
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        `Delete Product?\n\nAre you sure you want to delete "${name}"?`,
      );

      if (confirmed) {
        void deleteProduct(id, name);
      }

      return;
    }

    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete "${name}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            void deleteProduct(id, name);
          },
        },
      ],
    );
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        'Log out of Mouse Inventory?',
      );

      if (confirmed) {
        router.replace('/' as any);
      }

      return;
    }

    Alert.alert(
      'Log out',
      'Do you want to log out of Mouse Inventory?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: () => router.replace('/' as any),
        },
      ],
    );
  };

  const handleProfile = () => {
    const message =
      'Mouse Inventory Admin\nUsername: admin\nRole: Administrator';

    if (Platform.OS === 'web') {
      window.alert(message);
      return;
    }

    Alert.alert('Profile', message);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const keyword = searchText
      .toLowerCase()
      .trim();

    return products.filter((product) => {
      const matchSearch =
        product.name.toLowerCase().includes(keyword) ||
        product.brand.toLowerCase().includes(keyword) ||
        product.model.toLowerCase().includes(keyword) ||
        product.description
          .toLowerCase()
          .includes(keyword);

      const isLowStock = product.stock <= 3;

      const matchFilter =
        filterStatus === 'All' ||
        (filterStatus === 'Available' && !isLowStock) ||
        (filterStatus === 'Low in stock' && isLowStock);

      return matchSearch && matchFilter;
    });
  }, [products, searchText, filterStatus]);

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0,
  );

  const lowStockCount = products.filter(
    (product) => product.stock <= 3,
  ).length;

  const changeFilter = () => {
    if (filterStatus === 'All') {
      setFilterStatus('Available');
      return;
    }

    if (filterStatus === 'Available') {
      setFilterStatus('Low in stock');
      return;
    }

    setFilterStatus('All');
  };

  const renderProduct = ({
    item,
  }: {
    item: Product;
  }) => {
    const isLowStock = item.stock <= 3;

    return (
      <View style={styles.productCard}>
        {item.imageUrl ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.productImage}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <View style={styles.placeholderIcon}>
              <Text style={styles.placeholderMouse}>🖱️</Text>
            </View>
            <Text style={styles.noImageText}>
              Image unavailable
            </Text>
          </View>
        )}

        <View style={styles.productContent}>
          <View style={styles.topRow}>
            <Text style={styles.category}>MOUSE</Text>

            <View
              style={[
                styles.statusBadge,
                isLowStock
                  ? styles.lowStockBadge
                  : styles.activeBadge,
              ]}
            >
              <Text style={styles.statusText}>
                {isLowStock
                  ? 'Low in stock'
                  : 'Available'}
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
            ฿{item.price.toLocaleString('th-TH')}
          </Text>

          <Text
            style={styles.description}
            numberOfLines={3}
          >
            {item.description}
          </Text>

          <View style={styles.detailGrid}>
            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Model
              </Text>

              <Text style={styles.detailValue}>
                {item.model}
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Stock
              </Text>

              <Text
                style={[
                  styles.detailValue,
                  isLowStock &&
                    styles.lowStockText,
                ]}
              >
                {item.stock} units
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Status
              </Text>

              <Text style={styles.detailValue}>
                {item.status}
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Data source
              </Text>

              <Text style={styles.detailValue}>
                Cloud MySQL
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              router.push({
                pathname: '/edit',
                params: {
                  id: item.id,
                  name: item.name,
                  brand: item.brand,
                  model: item.model,
                  price: String(item.price),
                  stock: String(item.stock),
                  description: item.description,
                  imageUrl: item.imageUrl,
                  status: item.status,
                },
              }as any)
            }
          >
            <Text style={styles.editButtonText}>
              ✏️ Edit Product
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() =>
              handleDelete(item.id, item.name)
            }
          >
            <Text style={styles.deleteButtonText}>
              🗑️ Delete Product
            </Text>
          </TouchableOpacity>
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
              Cloud Product Management
            </Text>
          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutIcon}>⏻</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionSection}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>

            <TextInput
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search name, brand or model"
              placeholderTextColor="#94A3B8"
            />

            {searchText !== '' && (
              <TouchableOpacity
                onPress={() => setSearchText('')}
              >
                <Text style={styles.clearButton}>
                  ✕
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.addButton}
              onPress={loadProducts}
            >
              <Text style={styles.addButtonText}>
                ↻ Refresh Cloud
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.filterButton}
              onPress={changeFilter}
            >
              <Text
                style={styles.filterButtonText}
              >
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
                Loading products from Cloud...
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
                <Text
                  style={styles.retryButtonText}
                >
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
              contentContainerStyle={
                styles.productList
              }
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

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/add')}
          >
            <Text style={styles.navIcon}>➕</Text>
            <Text style={styles.navText}>Add</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.activeNavIcon}>
              🖱️
            </Text>
            <Text style={styles.activeNavText}>
              Products
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={handleProfile}
          >
            <Text style={styles.navIcon}>👤</Text>
            <Text style={styles.navText}>
              Profile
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

  logoutButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoutIcon: {
    color: '#94A3B8',
    fontSize: 18,
    fontWeight: '600',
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

  imagePlaceholder: {
    width: '100%',
    height: 145,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },

  placeholderIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
  },

  placeholderMouse: {
    fontSize: 27,
    opacity: 0.72,
  },

  noImageText: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 10,
    fontWeight: '500',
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

  description: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 8,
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

  editButton: {
    height: 44,
    backgroundColor: '#8B5CF6',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },

  editButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  deleteButton: {
    height: 44,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  deleteButtonText: {
    color: '#F87171',
    fontSize: 12,
    fontWeight: 'bold',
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

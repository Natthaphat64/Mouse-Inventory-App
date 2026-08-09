import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const PRODUCTS_URL =
  'http://119.59.102.161:3016/api/products';

export default function AddProductScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const [saving, setSaving] = useState(false);

  const saveProduct = async () => {
    if (name.trim() === '') {
      Alert.alert(
        'Missing information',
        'Please enter product name',
      );
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(PRODUCTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          brand: brand.trim(),
          model: model.trim(),
          price: Number(price) || 0,
          stock: Number(stock) || 0,
          description: description.trim(),
          image_url:
            imageUrl.trim() === ''
              ? null
              : imageUrl.trim(),
          status: 'available',
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Cannot add product',
        );
      }

      Alert.alert(
        'Success',
        `Product added successfully (ID: ${result.productId})`,
      );

      router.replace('/');
    } catch (error) {
      console.log('Add product error:', error);

      Alert.alert(
        'Error',
        'Cannot add product to Cloud Server',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.webBackground}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.title}>
              Add Product
            </Text>

            <Text style={styles.subtitle}>
              Add new mouse to inventory
            </Text>
          </View>

          <View style={styles.headerSpace} />
        </View>

        <ScrollView
          contentContainerStyle={styles.form}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.label}>
            Product Name *
          </Text>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Example: Logitech G304"
            placeholderTextColor="#64748B"
          />

          <Text style={styles.label}>Brand</Text>

          <TextInput
            style={styles.input}
            value={brand}
            onChangeText={setBrand}
            placeholder="Example: Logitech"
            placeholderTextColor="#64748B"
          />

          <Text style={styles.label}>Model</Text>

          <TextInput
            style={styles.input}
            value={model}
            onChangeText={setModel}
            placeholder="Example: G304"
            placeholderTextColor="#64748B"
          />

          <View style={styles.row}>
            <View style={styles.half}>
              <Text style={styles.label}>Price</Text>

              <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                placeholder="0"
                placeholderTextColor="#64748B"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.half}>
              <Text style={styles.label}>Stock</Text>

              <TextInput
                style={styles.input}
                value={stock}
                onChangeText={setStock}
                placeholder="0"
                placeholderTextColor="#64748B"
                keyboardType="numeric"
              />
            </View>
          </View>

          <Text style={styles.label}>
            Description
          </Text>

          <TextInput
            style={[
              styles.input,
              styles.descriptionInput,
            ]}
            value={description}
            onChangeText={setDescription}
            placeholder="Product description"
            placeholderTextColor="#64748B"
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.label}>
            Image URL
          </Text>

          <TextInput
            style={styles.input}
            value={imageUrl}
            onChangeText={setImageUrl}
            placeholder="https://example.com/mouse.jpg"
            placeholderTextColor="#64748B"
            autoCapitalize="none"
          />

          <Text style={styles.imageHelp}>
            Optional — leave blank if there is no image.
          </Text>

          <View style={styles.statusBox}>
            <View>
              <Text style={styles.statusLabel}>
                Product Status
              </Text>

              <Text style={styles.statusDescription}>
                New products will be available
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                Available
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.saveButton,
              saving && styles.disabledButton,
            ]}
            onPress={saveProduct}
            disabled={saving}
          >
            <Text style={styles.saveButtonText}>
              {saving
                ? 'Saving...'
                : '+ Add Product'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelButtonText}>
              Cancel
            </Text>
          </TouchableOpacity>
        </ScrollView>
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
    backgroundColor: '#111827',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  backText: {
    color: '#FFFFFF',
    fontSize: 36,
    lineHeight: 38,
  },

  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },

  headerSpace: {
    width: 40,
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

  form: {
    padding: 18,
    paddingBottom: 40,
  },

  label: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 7,
    marginTop: 13,
  },

  input: {
    minHeight: 48,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    paddingHorizontal: 13,
    color: '#FFFFFF',
    fontSize: 13,
  },

  descriptionInput: {
    height: 105,
    paddingTop: 13,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  half: {
    width: '48%',
  },

  imageHelp: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 6,
  },

  statusBox: {
    backgroundColor: '#1E293B',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    marginTop: 20,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  statusDescription: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 3,
  },

  statusBadge: {
    backgroundColor: '#166534',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
  },

  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  saveButton: {
    height: 50,
    backgroundColor: '#8B5CF6',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  cancelButton: {
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  cancelButtonText: {
    color: '#94A3B8',
    fontSize: 13,
  },
});
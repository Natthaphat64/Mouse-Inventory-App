import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

# อ่านข้อมูลเมาส์จาก products.json
df = pd.read_json("products.json")

# เลือกข้อมูลสำหรับวิเคราะห์
features = df[["price", "stock"]]

# ปรับขนาดข้อมูล
scaler = StandardScaler()
scaled_features = scaler.fit_transform(features)

# K-Means แบ่งเป็น 3 กลุ่ม
kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
df["cluster"] = kmeans.fit_predict(scaled_features)

# แสดงผล
print("\n========== MOUSE K-MEANS CLUSTERING RESULT ==========")
print(df[["id", "name", "brand", "price", "stock", "cluster"]])
print("=====================================================\n")

# สร้างกราฟ
plt.figure(figsize=(8, 5))

for cluster_id in range(3):
    cluster_data = df[df["cluster"] == cluster_id]

    plt.scatter(
        cluster_data["price"],
        cluster_data["stock"],
        label=f"Cluster {cluster_id}",
        s=120
    )

plt.title("Mouse K-Means Clustering (Price vs Stock)")
plt.xlabel("Product Price (THB)")
plt.ylabel("Units in Stock")
plt.legend()
plt.grid(True)

plt.show()

import { useMemo, useState } from "react";
import {
  MapPin,
  Package,
  Search,
  Warehouse,
  AlertTriangle,
} from "lucide-react";

import { useInventoryLots } from "../data/inventoryStore";
import "./InventoryLocations.css";

function InventoryLocations() {
  const lots = useInventoryLots();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tất cả");

  const today = "2026-11-23";

  const locations = useMemo(() => {
    const grouped = {};

    lots.forEach((lot) => {
      const location = lot.location || "Chưa xác định";

      if (!grouped[location]) {
        grouped[location] = [];
      }

      grouped[location].push(lot);
    });

    return Object.entries(grouped).map(([location, items]) => ({
      location,
      lots: items,
      totalQuantity: items.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
      lotCount: items.length,
    }));
  }, [lots]);

  const getStatus = (lot) => {
    const quality =
      lot.qualityStatus || lot.status || "Chưa xác định";

    if (quality !== "Đạt chất lượng") {
      return "Chờ kiểm tra";
    }

    if (lot.expiryDate < today) {
      return "Hết hạn";
    }

    return "Khả dụng";
  };

  const filteredLocations = locations.filter((item) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      item.location.toLowerCase().includes(keyword) ||
      item.lots.some((lot) =>
        `${lot.id} ${lot.sku} ${lot.product}`
          .toLowerCase()
          .includes(keyword)
      );

    const matchesFilter =
      filter === "Tất cả" ||
      item.lots.some((lot) => getStatus(lot) === filter);

    return matchesSearch && matchesFilter;
  });

  const totalQuantity = lots.reduce(
    (sum, lot) => sum + lot.quantity,
    0
  );

  const availableQuantity = lots
    .filter((lot) => getStatus(lot) === "Khả dụng")
    .reduce((sum, lot) => sum + lot.quantity, 0);

  const pendingQuantity = lots
    .filter((lot) => getStatus(lot) === "Chờ kiểm tra")
    .reduce((sum, lot) => sum + lot.quantity, 0);

  return (
    <div className="locations-page">
      <div className="locations-heading">
        <div>
          <h1>Vị trí lưu trữ kho</h1>
          <p>
            WMS – Theo dõi vị trí và số lượng hàng hóa tại từng khu vực
          </p>
        </div>
      </div>

      <div className="locations-stats">
        <div className="location-stat-card">
          <MapPin />
          <div>
            <span>Tổng vị trí có hàng</span>
            <strong>{locations.length}</strong>
          </div>
        </div>

        <div className="location-stat-card">
          <Package />
          <div>
            <span>Tổng số lượng theo lô mẫu</span>
            <strong>{totalQuantity.toLocaleString("vi-VN")}</strong>
          </div>
        </div>

        <div className="location-stat-card">
          <Warehouse />
          <div>
            <span>Hàng khả dụng</span>
            <strong>{availableQuantity.toLocaleString("vi-VN")}</strong>
          </div>
        </div>

        <div className="location-stat-card">
          <AlertTriangle />
          <div>
            <span>Chờ kiểm tra</span>
            <strong>{pendingQuantity.toLocaleString("vi-VN")}</strong>
          </div>
        </div>
      </div>

      <div className="locations-panel">
        <div className="locations-panel-heading">
          <div>
            <h2>Sơ đồ vị trí lưu trữ</h2>
            <p>
              Danh sách vị trí được ghi nhận trong dữ liệu mô phỏng
            </p>
          </div>

          <div className="locations-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm vị trí, mã lô, SKU..."
            />
          </div>
        </div>

        <div className="locations-filters">
          {["Tất cả", "Khả dụng", "Chờ kiểm tra", "Hết hạn"].map(
            (item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            )
          )}
        </div>

        <div className="location-cards">
          {filteredLocations.map((item) => (
            <div className="location-card" key={item.location}>
              <div className="location-card-heading">
                <div className="location-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3>{item.location}</h3>
                  <span>{item.lotCount} lô hàng</span>
                </div>
              </div>

              <div className="location-quantity">
                <strong>
                  {item.totalQuantity.toLocaleString("vi-VN")}
                </strong>
                <span>Sản phẩm</span>
              </div>

              <div className="location-lot-list">
                {item.lots.map((lot) => (
                  <div className="location-lot" key={lot.id}>
                    <div>
                      <strong>{lot.id}</strong>
                      <span>{lot.product}</span>
                      <small>{lot.sku}</small>
                    </div>

                    <div className="location-lot-right">
                      <strong>{lot.quantity}</strong>
                      <span
                        className={`location-status ${
                          getStatus(lot) === "Khả dụng"
                            ? "available"
                            : getStatus(lot) === "Hết hạn"
                              ? "expired"
                              : "pending"
                        }`}
                      >
                        {getStatus(lot)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredLocations.length === 0 && (
            <div className="locations-empty">
              Không tìm thấy vị trí lưu trữ phù hợp.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default InventoryLocations;
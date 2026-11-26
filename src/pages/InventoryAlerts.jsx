
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Clock,
  Package,
  ShieldAlert,
  Search,
} from "lucide-react";

import { products } from "../data/mockData";
import { useInventoryLots } from "../data/inventoryStore";
import "./InventoryAlerts.css";

function InventoryAlerts() {
  const lots = useInventoryLots();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tất cả");

  // Ngày mô phỏng của ABC Mart
  const today = "2026-11-23";

  const alerts = useMemo(() => {
    return lots.map((lot) => {
      const daysLeft = Math.ceil(
        (new Date(`${lot.expiryDate}T00:00:00`) -
          new Date(`${today}T00:00:00`)) /
          (1000 * 60 * 60 * 24)
      );

      const quality =
        lot.qualityStatus || lot.status || "Chưa xác định";

      let alertType = "";

      if (daysLeft < 0) {
        alertType = "Hết hạn";
      } else if (quality !== "Đạt chất lượng") {
        alertType = "Chờ kiểm tra";
      } else if (daysLeft <= 7) {
        alertType = "Cận hạn";
      }

      return {
        ...lot,
        daysLeft,
        alertType,
      };
    }).filter((lot) => lot.alertType);
  }, [lots]);

  // Cảnh báo tồn kho thấp theo SKU
  const lowStockProducts = products.filter((product) => {
    const quantity = lots
      .filter((lot) => lot.sku === product.sku)
      .reduce((sum, lot) => sum + lot.quantity, 0);

    return quantity > 0 && quantity < 100;
  });

  const filteredAlerts = alerts.filter((lot) => {
    const matchesSearch =
      `${lot.id} ${lot.sku} ${lot.product}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "Tất cả" || lot.alertType === filter;

    return matchesSearch && matchesFilter;
  });

  const countType = (type) =>
    alerts.filter((lot) => lot.alertType === type).length;

  return (
    <div className="alerts-page">
      <div className="alerts-heading">
        <div>
          <h1>Cảnh báo hàng hóa</h1>
          <p>
            WMS – Theo dõi hàng cận hạn, hết hạn và tình trạng
            chất lượng hàng hóa
          </p>
        </div>
      </div>

      <div className="alerts-stats">
        <div className="alerts-stat-card">
          <Clock />
          <div>
            <span>Hàng cận hạn</span>
            <strong>{countType("Cận hạn")}</strong>
          </div>
        </div>

        <div className="alerts-stat-card">
          <AlertTriangle />
          <div>
            <span>Hàng hết hạn</span>
            <strong>{countType("Hết hạn")}</strong>
          </div>
        </div>

        <div className="alerts-stat-card">
          <Package />
          <div>
            <span>SKU tồn kho thấp</span>
            <strong>{lowStockProducts.length}</strong>
          </div>
        </div>

        <div className="alerts-stat-card">
          <ShieldAlert />
          <div>
            <span>Chờ kiểm tra</span>
            <strong>{countType("Chờ kiểm tra")}</strong>
          </div>
        </div>
      </div>

      <div className="alerts-panel">
        <div className="alerts-panel-heading">
          <div>
            <h2>Danh sách cảnh báo theo lô</h2>
            <p>Ngày mô phỏng: 23/11/2026</p>
          </div>

          <div className="alerts-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm mã lô, SKU, sản phẩm..."
            />
          </div>
        </div>

        <div className="alerts-filters">
          {["Tất cả", "Cận hạn", "Hết hạn", "Chờ kiểm tra"].map(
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

        <div className="alerts-table-wrapper">
          <table className="alerts-table">
            <thead>
              <tr>
                <th>Mã lô</th>
                <th>SKU</th>
                <th>Sản phẩm</th>
                <th>Hạn sử dụng</th>
                <th>Còn lại</th>
                <th>Số lượng</th>
                <th>Vị trí</th>
                <th>Cảnh báo</th>
              </tr>
            </thead>

            <tbody>
              {filteredAlerts.map((lot) => (
                <tr key={lot.id}>
                  <td><strong>{lot.id}</strong></td>
                  <td>{lot.sku}</td>
                  <td>{lot.product}</td>
                  <td>{lot.expiryDate}</td>
                  <td>
                    {lot.daysLeft < 0
                      ? `Quá hạn ${Math.abs(lot.daysLeft)} ngày`
                      : `${lot.daysLeft} ngày`}
                  </td>
                  <td>{lot.quantity}</td>
                  <td>{lot.location}</td>
                  <td>
                    <span className={`alert-status ${
                      lot.alertType === "Hết hạn"
                        ? "expired"
                        : lot.alertType === "Cận hạn"
                          ? "near-expiry"
                          : "pending"
                    }`}>
                      {lot.alertType}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredAlerts.length === 0 && (
                <tr>
                  <td colSpan="8" className="alerts-empty-row">
                    Không có cảnh báo phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="alerts-panel">
        <div className="alerts-panel-heading">
          <div>
            <h2>Cảnh báo tồn kho thấp</h2>
            <p>Ngưỡng cảnh báo mô phỏng: dưới 100 sản phẩm/SKU</p>
          </div>
        </div>

        {lowStockProducts.length > 0 ? (
          <div className="alerts-table-wrapper">
            <table className="alerts-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Sản phẩm</th>
                  <th>Tồn kho theo lô</th>
                  <th>Ngưỡng cảnh báo</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((product) => {
                  const quantity = lots
                    .filter((lot) => lot.sku === product.sku)
                    .reduce((sum, lot) => sum + lot.quantity, 0);

                  return (
                    <tr key={product.sku}>
                      <td>{product.sku}</td>
                      <td>{product.name}</td>
                      <td>{quantity}</td>
                      <td>100</td>
                      <td>
                        <span className="alert-status near-expiry">
                          Tồn kho thấp
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="alerts-empty">
            Chưa có SKU nào dưới ngưỡng tồn kho cảnh báo.
          </div>
        )}
      </div>
    </div>
  );
}

export default InventoryAlerts;
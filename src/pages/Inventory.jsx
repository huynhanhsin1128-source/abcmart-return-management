
import { useMemo, useState } from "react";
import {
  Search,
  Boxes,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
} from "lucide-react";

import {
  products,
  inventorySummary,
} from "../data/mockData";

import { useInventoryLots } from "../data/inventoryStore";

import "./Inventory.css";
export default function Inventory() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [qualityFilter, setQualityFilter] = useState("Tất cả");
  const [expiryFilter, setExpiryFilter] = useState("Tất cả");
  const [selectedLot, setSelectedLot] = useState(null);
  const productLots = useInventoryLots();

  const categories = [
    "Tất cả",
    ...new Set(products.map((item) => item.category)),
  ];

  // Ngày hiện tại được lấy từ hệ thống
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date + "T00:00:00").toLocaleDateString("vi-VN");
  };

  // Xác định tình trạng hạn sử dụng
  const getExpiryStatus = (expiryDate) => {
    const expiry = new Date(expiryDate + "T00:00:00");
    const days = Math.ceil(
      (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (days < 0) return "Đã hết hạn";
    if (days <= 30) return "Cận hạn";

    return "Còn hạn";
  };

  // Dữ liệu cũ có hai giá trị:
  // "Đạt chất lượng" và "Cận hạn".
  // "Cận hạn" chưa đủ căn cứ để kết luận chất lượng.
 
const getQualityStatus = (item) => {
  // Ưu tiên trạng thái chất lượng mới trong dữ liệu
  if (item.qualityStatus) {
    return item.qualityStatus;
  }

  // Tương thích với dữ liệu cũ
  if (
    item.status === "Đạt chất lượng" ||
    item.status === "Không đạt chất lượng" ||
    item.status === "Chờ kiểm tra"
  ) {
    return item.status;
  }

  // Không suy luận chất lượng từ tình trạng hạn sử dụng
  return "Chưa xác định";
};

  // Xác định khả năng xuất kho
  const getInventoryStatus = (item) => {
    const quality = getQualityStatus(item);
    const expiry = getExpiryStatus(item.expiryDate);

    if (quality === "Chờ kiểm tra") return "Chờ kiểm tra";
    if (quality === "Không đạt chất lượng") return "Không khả dụng";
    if (quality !== "Đạt chất lượng") return "Chưa xác định";
    if (expiry === "Đã hết hạn") return "Không khả dụng";

    return "Khả dụng";
  };

  // Kết hợp thông tin lô hàng và sản phẩm
  
const inventoryData = useMemo(() => {
  return productLots.map((item) => {
    const product = products.find((p) => p.sku === item.sku);

    return {
      ...item,
      category: product?.category || "Khác",
      unit: product?.unit || "",

      // Trạng thái kiểm tra chất lượng
      qualityStatus: item.qualityStatus || "Chưa xác định",

      // Trạng thái có được phép xuất bán hay không
      inventoryStatus: item.inventoryStatus || "Chưa xác định",
    };
  });
}, []);


  // Lọc dữ liệu
  const filteredData = inventoryData.filter((item) => {
    const keyword = search.toLowerCase();

    const matchSearch = (
      `${item.id} ${item.sku} ${item.product} ${item.location}`
    )
      .toLowerCase()
      .includes(keyword);

    const matchCategory =
      category === "Tất cả" ||
      item.category === category;

    const matchQuality =
      qualityFilter === "Tất cả" ||
      getQualityStatus(item) === qualityFilter;

    const matchExpiry =
      expiryFilter === "Tất cả" ||
      getExpiryStatus(item.expiryDate) === expiryFilter;

    return (
      matchSearch &&
      matchCategory &&
      matchQuality &&
      matchExpiry
    );
  });

  const getQualityClass = (status) => {
    if (status === "Đạt chất lượng") return "inventory-good";
    if (status === "Không đạt chất lượng") return "inventory-expired";
    if (status === "Chờ kiểm tra") return "inventory-near-expiry";

    return "";
  };

  const getExpiryClass = (status) => {
    if (status === "Còn hạn") return "inventory-good";
    if (status === "Cận hạn") return "inventory-near-expiry";

    return "inventory-expired";
  };

  const getAvailabilityClass = (status) => {
    if (status === "Khả dụng") return "inventory-good";
    if (status === "Chờ kiểm tra") return "inventory-near-expiry";

    return "inventory-expired";
  };

  return (
    <div className="inventory-page">
      {/* TIÊU ĐỀ */}
      <div className="inventory-heading">
        <div>
          <h1>Quản lý tồn kho</h1>
          <p>
            Theo dõi hàng hóa theo SKU, lô sản phẩm,
            chất lượng và hạn sử dụng
          </p>
        </div>
      </div>

      {/* THỐNG KÊ TỒN KHO */}
      <div className="inventory-stats">
        <div className="inventory-stat-card">
          <div className="inventory-stat-icon blue">
            <Boxes />
          </div>
          <div>
            <span>Tổng tồn kho</span>
            <strong>
              {inventorySummary.totalQuantity.toLocaleString("vi-VN")}
            </strong>
            <small>Sản phẩm</small>
          </div>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon green">
            <CheckCircle />
          </div>
          <div>
            <span>Tồn kho khả dụng</span>
            <strong>
              {inventorySummary.availableQuantity.toLocaleString("vi-VN")}
            </strong>
            <small>Có thể xuất bán</small>
          </div>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon orange">
            <Clock />
          </div>
          <div>
            <span>Chờ kiểm tra</span>
            <strong>
              {inventorySummary.pendingInspection.toLocaleString("vi-VN")}
            </strong>
            <small>Chưa được xuất bán</small>
          </div>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon red">
            <AlertTriangle />
          </div>
          <div>
            <span>Hàng lỗi</span>
            <strong>
              {inventorySummary.defectiveQuantity.toLocaleString("vi-VN")}
            </strong>
            <small>Cần xử lý riêng</small>
          </div>
        </div>
      </div>

      {/* DANH SÁCH LÔ HÀNG */}
      <div className="inventory-panel">
        <div className="inventory-panel-header">
          <div>
            <h2>Danh sách tồn kho theo lô</h2>
            <p>
              Dữ liệu minh họa các lô hàng đang được quản lý tại kho
            </p>
          </div>
        </div>

        {/* BỘ LỌC */}
        <div className="inventory-filters">
          <div className="inventory-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm SKU, tên sản phẩm, mã lô..."
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "Tất cả"
                  ? "Tất cả danh mục"
                  : item}
              </option>
            ))}
          </select>

          <select
            value={qualityFilter}
            onChange={(e) => setQualityFilter(e.target.value)}
          >
            <option value="Tất cả">Tất cả chất lượng</option>
            <option value="Đạt chất lượng">Đạt chất lượng</option>
            <option value="Chờ kiểm tra">Chờ kiểm tra</option>
            <option value="Không đạt chất lượng">
              Không đạt chất lượng
            </option>
            <option value="Chưa xác định">Chưa xác định</option>
          </select>

          <select
            value={expiryFilter}
            onChange={(e) => setExpiryFilter(e.target.value)}
          >
            <option value="Tất cả">Tất cả hạn sử dụng</option>
            <option value="Còn hạn">Còn hạn</option>
            <option value="Cận hạn">Cận hạn</option>
            <option value="Đã hết hạn">Đã hết hạn</option>
          </select>
        </div>

        {/* BẢNG DỮ LIỆU */}
        <div className="inventory-table-wrapper">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Mã lô</th>
                <th>SKU</th>
                <th>Sản phẩm</th>
                <th>Danh mục</th>
                <th>Ngày nhập</th>
                <th>Hạn sử dụng</th>
                <th>Số lượng</th>
                <th>Vị trí</th>
                <th>Chất lượng</th>
                <th>Trạng thái hạn dùng</th>
                <th>Khả dụng</th>
                <th>Chi tiết</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item) => {
                const quality = getQualityStatus(item);
                const expiry = getExpiryStatus(item.expiryDate);
                const availability = getInventoryStatus(item);

                return (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.id}</strong>
                    </td>

                    <td>{item.sku}</td>
                    <td>{item.product}</td>
                    <td>{item.category}</td>
                    <td>{formatDate(item.receivedDate)}</td>
                    <td>{formatDate(item.expiryDate)}</td>

                    <td>
                      <strong>{item.quantity}</strong> {item.unit}
                    </td>

                    <td>{item.location}</td>

                    <td>
                      <span
                        className={`inventory-status ${getQualityClass(quality)}`}
                      >
                        {quality}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`inventory-status ${getExpiryClass(expiry)}`}
                      >
                        {expiry}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`inventory-status ${getAvailabilityClass(availability)}`}
                      >
                        {availability}
                      </span>
                    </td>

                    <td>
                      <button
                        className="inventory-detail-button"
                        onClick={() => setSelectedLot(item)}
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="12" className="inventory-empty">
                    Không tìm thấy lô hàng phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="inventory-table-footer">
          Hiển thị {filteredData.length} / {inventoryData.length} lô hàng mẫu
        </div>
      </div>

      {/* CẢNH BÁO HẠN SỬ DỤNG */}
      <div className="inventory-warning">
        <AlertTriangle size={21} />

        <div>
          <strong>Cảnh báo hạn sử dụng</strong>
          <p>
            Hệ thống ưu tiên xuất những lô có hạn sử dụng gần nhất
            theo nguyên tắc FEFO. Đồng thời, hệ thống theo dõi
            thứ tự nhập kho theo FIFO. Hàng hết hạn hoặc chưa
            được xác nhận chất lượng không được xuất bán.
          </p>
        </div>
      </div>

      {/* CHI TIẾT LÔ HÀNG */}
      {selectedLot && (
        <div
          className="inventory-modal-overlay"
          onClick={() => setSelectedLot(null)}
        >
          <div
            className="inventory-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Chi tiết lô hàng</h2>

            <div className="inventory-detail-list">
              <p><strong>Mã lô:</strong> {selectedLot.id}</p>
              <p><strong>SKU:</strong> {selectedLot.sku}</p>
              <p><strong>Sản phẩm:</strong> {selectedLot.product}</p>
              <p><strong>Danh mục:</strong> {selectedLot.category}</p>
              <p>
                <strong>Ngày nhập:</strong>{" "}
                {formatDate(selectedLot.receivedDate)}
              </p>
              <p>
                <strong>Hạn sử dụng:</strong>{" "}
                {formatDate(selectedLot.expiryDate)}
              </p>
              <p>
                <strong>Số lượng:</strong>{" "}
                {selectedLot.quantity} {selectedLot.unit}
              </p>
              <p><strong>Vị trí:</strong> {selectedLot.location}</p>
              <p>
                <strong>Chất lượng:</strong>{" "}
                {getQualityStatus(selectedLot)}
              </p>
              <p>
                <strong>Tình trạng hạn sử dụng:</strong>{" "}
                {getExpiryStatus(selectedLot.expiryDate)}
              </p>
              <p>
                <strong>Khả năng xuất kho:</strong>{" "}
                {getInventoryStatus(selectedLot)}
              </p>
            </div>

            <button
              className="inventory-close-button"
              onClick={() => setSelectedLot(null)}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


import { useMemo, useState } from "react";
import {
  ArrowDownUp,
  Search,
  Boxes,
  CheckCircle,
  Clock,
  AlertTriangle,
  CalendarClock,
  PackageCheck,
} from "lucide-react";

import { products } from "../data/mockData";

import {
  useInventoryLots,
  useInventoryTransactions,
  confirmStockOut,
} from "../data/inventoryStore";
import "./FIFOFEFO.css";

export default function FIFOFEFO() {
  const [search, setSearch] = useState("");
  const [selectedSku, setSelectedSku] = useState("");
  const [quantity, setQuantity] = useState("");
  const [method, setMethod] = useState("FEFO");
  const [message, setMessage] = useState("");
  const productLots = useInventoryLots();
  const transactions = useInventoryTransactions();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getExpiryStatus = (date) => {
    const expiry = new Date(date + "T00:00:00");
    const days = Math.ceil(
      (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (days < 0) return "Đã hết hạn";
    if (days <= 30) return "Cận hạn";
    return "Còn hạn";
  };

  const getQualityStatus = (item) => {
    if (item.qualityStatus) return item.qualityStatus;

    if (
      item.status === "Đạt chất lượng" ||
      item.status === "Không đạt chất lượng" ||
      item.status === "Chờ kiểm tra"
    ) {
      return item.status;
    }

    return "Chưa xác định";
  };

  const lots = useMemo(() => {
    return productLots.map((item) => {
      const product = products.find(
        (p) => p.sku === item.sku
      );

      const quality = getQualityStatus(item);
      const expiryStatus = getExpiryStatus(item.expiryDate);

      const available =
        quality === "Đạt chất lượng" &&
        expiryStatus !== "Đã hết hạn";

      return {
        ...item,
        category: product?.category || "Khác",
        unit: product?.unit || "",
        qualityStatus: quality,
        expiryStatus,
        available,
      };
    });
  }, []);

  // Chỉ các lô đạt chất lượng và chưa hết hạn
  // mới được đưa vào danh sách đề xuất xuất kho.
  const eligibleLots = lots.filter(
    (item) => item.available && item.quantity > 0
  );

  // Sắp xếp theo FEFO: hạn sử dụng gần nhất trước.
  const fefoLots = [...eligibleLots].sort(
    (a, b) =>
      new Date(a.expiryDate) - new Date(b.expiryDate) ||
      new Date(a.receivedDate) - new Date(b.receivedDate)
  );

  // Sắp xếp theo FIFO: ngày nhập kho sớm nhất trước.
  const fifoLots = [...eligibleLots].sort(
    (a, b) =>
      new Date(a.receivedDate) - new Date(b.receivedDate)
  );

  const orderedLots = method === "FEFO" ? fefoLots : fifoLots;

  const filteredLots = orderedLots.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      `${item.id} ${item.sku} ${item.product} ${item.location}`
        .toLowerCase()
        .includes(keyword)
    );
  });

  const selectedProductLots = orderedLots.filter(
    (item) => item.sku === selectedSku
  );

  const totalEligibleQuantity = eligibleLots.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const formatDate = (date) =>
    new Date(date + "T00:00:00").toLocaleDateString("vi-VN");

  const handleExport = () => {
  const result = confirmStockOut({
    sku: selectedSku,
    quantity,
    method,
  });

  setMessage(result.message);

  if (result.success) {
    setQuantity("");
  }
};

  return (
    <div className="fifo-page">
      <div className="fifo-heading">
        <div>
          <h1>Luân chuyển hàng hóa FIFO/FEFO</h1>
          <p>
            WMS – Theo dõi thứ tự nhập kho và đề xuất
            xuất hàng theo hạn sử dụng
          </p>
        </div>
      </div>

      {/* THỐNG KÊ */}
      <div className="fifo-stats">
        <div className="fifo-stat-card">
          <Boxes />
          <div>
            <span>Tổng số lô mẫu</span>
            <strong>{lots.length}</strong>
          </div>
        </div>

        <div className="fifo-stat-card">
          <CheckCircle />
          <div>
            <span>Lô đủ điều kiện xuất</span>
            <strong>{eligibleLots.length}</strong>
          </div>
        </div>

        <div className="fifo-stat-card">
          <PackageCheck />
          <div>
            <span>Tổng lượng khả dụng</span>
            <strong>{totalEligibleQuantity.toLocaleString("vi-VN")}</strong>
          </div>
        </div>

        <div className="fifo-stat-card">
          <Clock />
          <div>
            <span>Lô chờ kiểm tra / không đủ điều kiện</span>
            <strong>{lots.length - eligibleLots.length}</strong>
          </div>
        </div>
      </div>

      {/* GIẢI THÍCH NGUYÊN TẮC */}
      <div className="fifo-methods">
        <div className="fifo-method-card">
          <CalendarClock />
          <div>
            <h3>FEFO – First Expired, First Out</h3>
            <p>
              Ưu tiên xuất lô có hạn sử dụng gần nhất
              để hạn chế hàng hết hạn và giảm hao hụt.
            </p>
          </div>
        </div>

        <div className="fifo-method-card">
          <ArrowDownUp />
          <div>
            <h3>FIFO – First In, First Out</h3>
            <p>
              Ưu tiên xuất lô được nhập kho trước,
              hỗ trợ kiểm soát thứ tự luân chuyển hàng hóa.
            </p>
          </div>
        </div>
      </div>

      {/* LỰA CHỌN NGUYÊN TẮC */}
      <div className="fifo-panel">
        <div className="fifo-panel-header">
          <div>
            <h2>Danh sách lô hàng đề xuất xuất kho</h2>
            <p>
              Chỉ hiển thị các lô đã đạt chất lượng,
              còn hạn sử dụng và có số lượng tồn.
            </p>
          </div>

          <div className="fifo-method-select">
            <button
              className={method === "FEFO" ? "active" : ""}
              onClick={() => setMethod("FEFO")}
            >
              FEFO
            </button>

            <button
              className={method === "FIFO" ? "active" : ""}
              onClick={() => setMethod("FIFO")}
            >
              FIFO
            </button>
          </div>
        </div>

        <div className="fifo-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm mã lô, SKU hoặc sản phẩm..."
          />
        </div>

        <div className="fifo-table-wrapper">
          <table className="fifo-table">
            <thead>
              <tr>
                <th>Thứ tự</th>
                <th>Mã lô</th>
                <th>SKU</th>
                <th>Sản phẩm</th>
                <th>Ngày nhập</th>
                <th>Hạn sử dụng</th>
                <th>Số lượng</th>
                <th>Vị trí</th>
                <th>Trạng thái</th>
              </tr>
            </thead>

            <tbody>
              {filteredLots.map((item, index) => (
                <tr key={item.id}>
                  <td>
                    <strong>{index + 1}</strong>
                  </td>
                  <td><strong>{item.id}</strong></td>
                  <td>{item.sku}</td>
                  <td>{item.product}</td>
                  <td>{formatDate(item.receivedDate)}</td>
                  <td>{formatDate(item.expiryDate)}</td>
                  <td>
                    <strong>{item.quantity}</strong> {item.unit}
                  </td>
                  <td>{item.location}</td>
                  <td>
                    <span className="fifo-eligible">
                      Đủ điều kiện xuất
                    </span>
                  </td>
                </tr>
              ))}

              {filteredLots.length === 0 && (
                <tr>
                  <td colSpan="9" className="fifo-empty">
                    Không có lô hàng phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="fifo-note">
          <AlertTriangle size={19} />
          <p>
            Thứ tự ưu tiên thay đổi theo nguyên tắc đang chọn.
            Lô chờ kiểm tra, không đạt chất lượng hoặc hết hạn
            không được đưa vào danh sách xuất kho.
          </p>
        </div>
      </div>

      {/* XUẤT KHO */}
      <div className="fifo-panel fifo-export-panel">
        <div className="fifo-panel-header">
          <div>
            <h2>Xuất kho</h2>
            <p>
              Chọn sản phẩm và số lượng để hệ thống đề xuất
              các lô hàng theo thứ tự {method}.
            </p>
          </div>
        </div>

        <div className="fifo-export-form">
          <div>
            <label>Chọn SKU / sản phẩm</label>
            <select
              value={selectedSku}
              onChange={(e) => {
                setSelectedSku(e.target.value);
                setMessage("");
              }}
            >
              <option value="">-- Chọn sản phẩm --</option>
              {products.map((item) => (
                <option key={item.sku} value={item.sku}>
                  {item.sku} - {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Số lượng cần xuất</label>
            <input
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value);
                setMessage("");
              }}
              placeholder="Nhập số lượng"
            />
          </div>

          <button onClick={handleExport}>
            <ArrowDownUp size={17} />
            Xác nhận xuất kho
          </button>
        </div>

        {selectedSku && (
          <p className="fifo-available-info">
            Tồn kho khả dụng của SKU {selectedSku}:{" "}
            <strong>
              {selectedProductLots.reduce(
                (sum, item) => sum + item.quantity,
                0
              )}
            </strong>
          </p>
        )}

        {message && (
          <div className="fifo-message">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
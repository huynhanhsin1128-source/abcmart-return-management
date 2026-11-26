
import { useMemo, useState } from "react";
import {
  Search,
  Package,
  ClipboardCheck,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Eye,
} from "lucide-react";
import { returnRequests } from "../data/mockData";
import "./Warehouse.css";

const initialReceipts = returnRequests
  .filter((item) => item.status === "Đã phê duyệt")
  .map((item) => ({
    ...item,
    inspectionStatus: "Chờ kiểm tra",
    inspectionResult: "",
    receivedQuantity: item.quantity,
  }));

export default function Warehouse() {
  const [receipts, setReceipts] = useState(initialReceipts);
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredReceipts = useMemo(() => {
    return receipts.filter((item) =>
      `${item.id} ${item.orderId} ${item.customer} ${item.product}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [receipts, search]);

  const waiting = receipts.filter(
    (item) => item.inspectionStatus === "Chờ kiểm tra"
  ).length;

  const passed = receipts.filter(
    (item) => item.inspectionStatus === "Đạt chất lượng"
  ).length;

  const defective = receipts.filter(
    (item) => item.inspectionStatus === "Không đạt chất lượng"
  ).length;

  const updateInspection = (id, result) => {
    setReceipts((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              inspectionStatus: result,
              inspectionResult: result,
            }
          : item
      )
    );

    setSelectedItem(null);
  };

  return (
    <div className="warehouse-page">
      <div className="page-heading">
        <div>
          <h1>Tiếp nhận và kiểm tra hàng trả về</h1>
          <p>
            WMS – Quản lý hàng hóa được chuyển đến từ hệ thống RMS
          </p>
        </div>
      </div>

      <div className="warehouse-stats">
        <div className="warehouse-stat">
          <Package />
          <div>
            <span>Tổng hàng tiếp nhận</span>
            <strong>{receipts.length}</strong>
          </div>
        </div>

        <div className="warehouse-stat">
          <ClipboardCheck />
          <div>
            <span>Chờ kiểm tra</span>
            <strong>{waiting}</strong>
          </div>
        </div>

        <div className="warehouse-stat">
          <CheckCircle />
          <div>
            <span>Đạt chất lượng</span>
            <strong>{passed}</strong>
          </div>
        </div>

        <div className="warehouse-stat">
          <XCircle />
          <div>
            <span>Không đạt chất lượng</span>
            <strong>{defective}</strong>
          </div>
        </div>
      </div>

      <div className="warehouse-panel">
        <div className="warehouse-panel-heading">
          <div>
            <h2>Danh sách hàng trả về</h2>
            <p>
              Các yêu cầu đã được RMS phê duyệt và chuyển đến WMS
            </p>
          </div>

          <div className="warehouse-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm mã trả hàng, khách hàng..."
            />
          </div>
        </div>

        <div className="warehouse-table-wrapper">
          <table className="warehouse-table">
            <thead>
              <tr>
                <th>Mã trả hàng</th>
                <th>Đơn hàng</th>
                <th>Khách hàng</th>
                <th>Sản phẩm</th>
                <th>Số lượng</th>
                <th>Trạng thái kiểm tra</th>
                <th>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {filteredReceipts.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.id}</strong></td>
                  <td>{item.orderId}</td>
                  <td>{item.customer}</td>
                  <td>{item.product}</td>
                  <td>{item.quantity}</td>
                  <td>
                    <span
                      className={`inspection-status ${
                        item.inspectionStatus === "Đạt chất lượng"
                          ? "status-passed"
                          : item.inspectionStatus === "Không đạt chất lượng"
                          ? "status-defective"
                          : "status-waiting"
                      }`}
                    >
                      {item.inspectionStatus}
                    </span>
                  </td>
                  <td>
                    <button
                      className="inspection-button"
                      onClick={() => setSelectedItem(item)}
                    >
                      <Eye size={16} />
                      Kiểm tra
                    </button>
                  </td>
                </tr>
              ))}

              {filteredReceipts.length === 0 && (
                <tr>
                  <td colSpan="7" className="warehouse-empty">
                    Không tìm thấy dữ liệu phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="warehouse-note">
        <AlertTriangle size={20} />
        <p>
          <strong>Lưu ý nghiệp vụ:</strong> Hàng trả về phải được kiểm tra
          chất lượng trước khi nhập vào tồn kho có thể bán. Hàng không đạt
          phải được tách riêng để xử lý, không được cộng vào tồn kho khả dụng.
        </p>
      </div>

      {selectedItem && (
        <div
          className="warehouse-modal-overlay"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="warehouse-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Kiểm tra hàng trả về</h2>
            <p><strong>Mã trả hàng:</strong> {selectedItem.id}</p>
            <p><strong>Đơn hàng:</strong> {selectedItem.orderId}</p>
            <p><strong>Khách hàng:</strong> {selectedItem.customer}</p>
            <p><strong>Sản phẩm:</strong> {selectedItem.product}</p>
            <p><strong>Số lượng:</strong> {selectedItem.quantity}</p>
            <p><strong>Lý do trả:</strong> {selectedItem.reason}</p>

            <div className="inspection-warning">
              Vui lòng kiểm tra bao bì, chất lượng và điều kiện bảo quản
              trước khi xác nhận kết quả.
            </div>

            <div className="inspection-actions">
              <button
                className="button-passed"
                onClick={() =>
                  updateInspection(selectedItem.id, "Đạt chất lượng")
                }
              >
                <CheckCircle size={16} />
                Đạt chất lượng
              </button>

              <button
                className="button-defective"
                onClick={() =>
                  updateInspection(selectedItem.id, "Không đạt chất lượng")
                }
              >
                <XCircle size={16} />
                Không đạt
              </button>

              <button
                className="button-cancel"
                onClick={() => setSelectedItem(null)}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
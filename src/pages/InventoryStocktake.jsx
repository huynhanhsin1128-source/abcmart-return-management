
import { useMemo, useState } from "react";
import {
  ClipboardCheck,
  Package,
  AlertTriangle,
  CheckCircle,
  Search,
} from "lucide-react";

import { useInventoryLots, useStocktakeRecords, confirmStocktake } from "../data/inventoryStore";
import "./InventoryStocktake.css";

function InventoryStocktake() {
  const lots = useInventoryLots();
  const records = useStocktakeRecords();

  const [search, setSearch] = useState("");
  const [selectedLot, setSelectedLot] = useState("");
  const [actualQuantity, setActualQuantity] = useState("");
  const [message, setMessage] = useState("");

  const filteredLots = useMemo(() => {
    return lots.filter((lot) =>
      `${lot.id} ${lot.sku} ${lot.product} ${lot.location}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [lots, search]);

  const selectedRecord = records.filter(
    (record) => record.lotId === selectedLot
  );

  const currentLot = lots.find((lot) => lot.id === selectedLot);

  const totalLots = lots.length;
  const countedLots = new Set(records.map((record) => record.lotId)).size;
  const differenceLots = new Set(
    records
      .filter((record) => record.difference !== 0)
      .map((record) => record.lotId)
  ).size;

  const handleStocktake = () => {
    const result = confirmStocktake({
      lotId: selectedLot,
      actualQuantity,
    });

    setMessage(result.message);

    if (result.success) {
      setActualQuantity("");
      setSelectedLot("");
    }
  };

  return (
    <div className="stocktake-page">
      <div className="stocktake-heading">
        <div>
          <h1>Kiểm kê kho</h1>
          <p>
            WMS – Đối chiếu số lượng tồn kho trên hệ thống
            với số lượng kiểm đếm thực tế
          </p>
        </div>
      </div>

      <div className="stocktake-stats">
        <div className="stocktake-stat-card">
          <Package />
          <div>
            <span>Tổng số lô hàng</span>
            <strong>{totalLots}</strong>
          </div>
        </div>

        <div className="stocktake-stat-card">
          <CheckCircle />
          <div>
            <span>Lô đã kiểm kê</span>
            <strong>{countedLots}</strong>
          </div>
        </div>

        <div className="stocktake-stat-card">
          <AlertTriangle />
          <div>
            <span>Lô có chênh lệch</span>
            <strong>{differenceLots}</strong>
          </div>
        </div>

        <div className="stocktake-stat-card">
          <ClipboardCheck />
          <div>
            <span>Lô chưa kiểm kê</span>
            <strong>{Math.max(totalLots - countedLots, 0)}</strong>
          </div>
        </div>
      </div>

      <div className="stocktake-panel">
        <div className="stocktake-panel-heading">
          <div>
            <h2>Danh sách lô hàng tồn kho</h2>
            <p>Chọn lô hàng để thực hiện kiểm đếm thực tế</p>
          </div>

          <div className="stocktake-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm mã lô, SKU, sản phẩm..."
            />
          </div>
        </div>

        <div className="stocktake-table-wrapper">
          <table className="stocktake-table">
            <thead>
              <tr>
                <th>Mã lô</th>
                <th>SKU</th>
                <th>Sản phẩm</th>
                <th>Vị trí</th>
                <th>Tồn hệ thống</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {filteredLots.map((lot) => {
                const latestRecord = records.find(
                  (record) => record.lotId === lot.id
                );

                return (
                  <tr key={lot.id}>
                    <td><strong>{lot.id}</strong></td>
                    <td>{lot.sku}</td>
                    <td>{lot.product}</td>
                    <td>{lot.location}</td>
                    <td>{lot.quantity.toLocaleString("vi-VN")}</td>
                    <td>
                      <span className={`stocktake-status ${
                        !latestRecord
                          ? "pending"
                          : latestRecord.difference === 0
                            ? "matched"
                            : "different"
                      }`}>
                        {!latestRecord
                          ? "Chưa kiểm kê"
                          : latestRecord.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="stocktake-select-btn"
                        onClick={() => {
                          setSelectedLot(lot.id);
                          setActualQuantity("");
                          setMessage("");
                        }}
                      >
                        Kiểm kê
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredLots.length === 0 && (
                <tr>
                  <td colSpan="7" className="stocktake-empty-row">
                    Không tìm thấy lô hàng phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {currentLot && (
        <div className="stocktake-panel stocktake-form-panel">
          <div className="stocktake-panel-heading">
            <div>
              <h2>Nhập kết quả kiểm đếm</h2>
              <p>Đang kiểm kê lô {currentLot.id}</p>
            </div>
          </div>

          <div className="stocktake-detail-grid">
            <div>
              <span>Sản phẩm</span>
              <strong>{currentLot.product}</strong>
            </div>
            <div>
              <span>Mã SKU</span>
              <strong>{currentLot.sku}</strong>
            </div>
            <div>
              <span>Vị trí</span>
              <strong>{currentLot.location}</strong>
            </div>
            <div>
              <span>Tồn kho hệ thống</span>
              <strong>{currentLot.quantity}</strong>
            </div>
          </div>

          <div className="stocktake-input-group">
            <label>Số lượng thực tế kiểm đếm</label>
            <input
              type="number"
              min="0"
              step="1"
              value={actualQuantity}
              onChange={(e) => setActualQuantity(e.target.value)}
              placeholder="Nhập số lượng thực tế..."
            />
          </div>

          <button
            className="stocktake-confirm-btn"
            onClick={handleStocktake}
            disabled={
              actualQuantity.trim() === "" ||
              !Number.isInteger(Number(actualQuantity)) ||
              Number(actualQuantity) < 0
            }
          >
            <ClipboardCheck size={17} />
            Xác nhận kiểm kê
          </button>

          {message && (
            <div className="stocktake-message">{message}</div>
          )}
        </div>
      )}

      <div className="stocktake-panel">
        <div className="stocktake-panel-heading">
          <div>
            <h2>Lịch sử kiểm kê</h2>
            <p>Kết quả kiểm đếm đã được xác nhận</p>
          </div>
        </div>

        {records.length > 0 ? (
          <div className="stocktake-table-wrapper">
            <table className="stocktake-table">
              <thead>
                <tr>
                  <th>Mã kiểm kê</th>
                  <th>Mã lô</th>
                  <th>Tồn hệ thống trước kiểm kê</th>
                  <th>Thực tế</th>
                  <th>Chênh lệch</th>
                  <th>Kết quả</th>
                  <th>Thời gian</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td><strong>{record.id}</strong></td>
                    <td>{record.lotId}</td>
                    <td>{record.systemQuantity}</td>
                    <td>{record.actualQuantity}</td>
                    <td>
                      {record.difference > 0 ? "+" : ""}
                      {record.difference}
                    </td>
                    <td>{record.status}</td>
                    <td>{record.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="stocktake-empty">
            Chưa có dữ liệu kiểm kê. Hãy chọn một lô hàng để bắt đầu.
          </div>
        )}
      </div>
    </div>
  );
}

export default InventoryStocktake;
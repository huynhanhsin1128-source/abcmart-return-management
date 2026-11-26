
import { useMemo } from "react";
import {
  History,
  Boxes,
  PackageCheck,
  CalendarClock,
  ArrowDownUp,
} from "lucide-react";

import { useInventoryTransactions } from "../data/inventoryStore";
import "./InventoryHistory.css";

function InventoryHistory() {
  const transactions = useInventoryTransactions();

  // Thống kê giao dịch
  const totalTransactions = transactions.length;

  const totalExportQuantity = useMemo(
    () =>
      transactions.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      ),
    [transactions]
  );

  const totalLots = useMemo(
    () =>
      transactions.reduce(
        (sum, item) =>
          sum + (item.allocations?.length || 0),
        0
      ),
    [transactions]
  );

  return (
    <div className="history-page">
      {/* TIÊU ĐỀ */}
      <div className="history-heading">
        <div>
          <h1>Lịch sử luân chuyển hàng hóa</h1>
          <p>
            WMS – Theo dõi các giao dịch xuất kho theo nguyên tắc
            FIFO/FEFO
          </p>
        </div>
      </div>

      {/* THỐNG KÊ */}
      <div className="history-stats">
        <div className="history-stat-card">
          <History />
          <div>
            <span>Tổng giao dịch</span>
            <strong>{totalTransactions}</strong>
          </div>
        </div>

        <div className="history-stat-card">
          <PackageCheck />
          <div>
            <span>Tổng lượng xuất</span>
            <strong>
              {totalExportQuantity.toLocaleString("vi-VN")}
            </strong>
          </div>
        </div>

        <div className="history-stat-card">
          <Boxes />
          <div>
            <span>Số lượt xuất từ lô</span>
            <strong>{totalLots}</strong>
          </div>
        </div>
      </div>

      {/* DANH SÁCH LỊCH SỬ */}
      <div className="history-panel">
        <div className="history-panel-header">
          <div>
            <h2>Chi tiết giao dịch xuất kho</h2>
            <p>
              Dữ liệu được ghi nhận sau khi xác nhận xuất kho
              tại chức năng FIFO/FEFO.
            </p>
          </div>
        </div>

        {transactions.length > 0 ? (
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Mã giao dịch</th>
                  <th>Thời gian</th>
                  <th>SKU</th>
                  <th>Sản phẩm</th>
                  <th>Mã lô</th>
                  <th>Phương pháp</th>
                  <th>Số lượng xuất</th>
                  <th>Vị trí</th>
                </tr>
              </thead>

              <tbody>
                {transactions.flatMap((transaction) =>
                  (transaction.allocations || []).map(
                    (allocation, index) => (
                      <tr
                        key={`${transaction.id}-${allocation.lotId}`}
                      >
                        <td>
                          <strong>{transaction.id}</strong>
                        </td>

                        <td>{transaction.date}</td>

                        <td>{allocation.sku}</td>

                        <td>{allocation.product}</td>

                        <td>
                          <strong>{allocation.lotId}</strong>
                        </td>

                        <td>
                          <span
                            className={`history-method ${
                              transaction.method === "FEFO"
                                ? "fefo"
                                : "fifo"
                            }`}
                          >
                            {transaction.method}
                          </span>
                        </td>

                        <td>
                          <strong>
                            {allocation.quantity.toLocaleString(
                              "vi-VN"
                            )}
                          </strong>
                        </td>

                        <td>{allocation.location}</td>
                      </tr>
                    )
                  )
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="history-empty">
            <CalendarClock size={42} />
            <h3>Chưa có lịch sử luân chuyển</h3>
            <p>
              Các giao dịch sẽ xuất hiện tại đây sau khi bạn
              xác nhận xuất kho trong trang FIFO/FEFO.
            </p>
          </div>
        )}

        <div className="history-note">
          <ArrowDownUp size={18} />
          <p>
            Mỗi giao dịch được ghi nhận theo phương pháp FIFO
            hoặc FEFO, kèm mã lô và số lượng thực tế đã xuất.
          </p>
        </div>
      </div>
    </div>
  );
}

export default InventoryHistory;
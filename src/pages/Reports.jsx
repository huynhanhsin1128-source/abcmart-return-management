
import { useMemo } from "react";
import {
  ClipboardList,
  Package,
  TrendingUp,
  ArrowDownToLine,
  ArrowUpFromLine,
  CheckCircle,
  Clock,
  AlertTriangle,
  ClipboardCheck,
} from "lucide-react";

import {
  companyInfo,
  returnSummary,
} from "../data/mockData";

import {
  useInventoryLots,
  useInventoryTransactions,
  useStocktakeRecords,
  useStockCounts,
} from "../data/inventoryStore";

import "./Reports.css";

function Reports() {
  const lots = useInventoryLots();
  const transactions = useInventoryTransactions();
  const stocktakeRecords = useStocktakeRecords();
  const stockCounts = useStockCounts();

  // Tổng hợp số liệu tồn kho từ WMS
  const inventoryStats = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);

    const total = lots.reduce(
      (sum, lot) => sum + Number(lot.quantity || 0),
      0
    );

    const available = lots.reduce((sum, lot) => {
      const quality = lot.qualityStatus || lot.status || "";

      const eligible =
        quality === "Đạt chất lượng" &&
        lot.expiryDate >= today &&
        Number(lot.quantity) > 0;

      return sum + (eligible ? Number(lot.quantity) : 0);
    }, 0);

    const pending = lots.reduce((sum, lot) => {
      const quality = lot.qualityStatus || lot.status || "";

      return sum + (
        quality === "Chờ kiểm tra"
          ? Number(lot.quantity || 0)
          : 0
      );
    }, 0);

    const defective = lots.reduce((sum, lot) => {
      const quality = lot.qualityStatus || lot.status || "";

      return sum + (
        quality === "Không đạt chất lượng"
          ? Number(lot.quantity || 0)
          : 0
      );
    }, 0);

    return { total, available, pending, defective };
  }, [lots]);

  // Tổng hợp giao dịch kho
  const transactionStats = useMemo(() => {
    const stockIn = transactions
      .filter((item) => item.type === "Nhập kho")
      .reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      );

    const stockOut = transactions
      .filter((item) => item.type === "Xuất kho")
      .reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      );

    return {
      stockIn,
      stockOut,
      total: transactions.length,
    };
  }, [transactions]);

  // Tổng hợp kết quả kiểm kê
  const stocktakeStats = useMemo(() => {
    const records = [...stocktakeRecords, ...stockCounts];

    return {
      total: records.length,
      matched: records.filter(
        (item) =>
          item.status === "Khớp" ||
          item.reconciliationStatus === "Đã đối chiếu"
      ).length,
      shortage: records.filter(
        (item) => item.status === "Thiếu hàng"
      ).length,
      surplus: records.filter(
        (item) => item.status === "Thừa hàng"
      ).length,
    };
  }, [stocktakeRecords, stockCounts]);

  const returnItems = [
    {
      label: "Đã phê duyệt",
      value: returnSummary.approved,
      color: "green",
    },
    {
      label: "Chờ phê duyệt",
      value: returnSummary.pendingApproval,
      color: "orange",
    },
    {
      label: "Đã từ chối",
      value: returnSummary.rejected,
      color: "red",
    },
    {
      label: "Chờ kiểm tra",
      value: returnSummary.pendingInspection,
      color: "blue",
    },
    {
      label: "Hoàn tất",
      value: returnSummary.completed,
      color: "purple",
    },
  ];

  const maxReturnValue = Math.max(
    ...returnItems.map((item) => Number(item.value || 0)),
    1
  );

  const formatNumber = (value) =>
    Number(value || 0).toLocaleString("vi-VN");

  const exportReport = () => {
    const rows = [
      ["BAO CAO QUAN TRI ABC MART"],
      ["Ngay xuat", new Date().toLocaleDateString("vi-VN")],
      [],
      ["I. TONG QUAN"],
      ["Tong yeu cau tra hang", companyInfo.totalReturns],
      ["Ty le tra hang", `${companyInfo.returnRate}%`],
      ["Tong ton kho", inventoryStats.total],
      ["Tong giao dich kho", transactionStats.total],
      [],
      ["II. TINH HINH DOI TRA"],
      ["Trang thai", "So luong"],
      ...returnItems.map((item) => [item.label, item.value]),
      [],
      ["III. TINH HINH TON KHO"],
      ["Du dieu kien xuat", inventoryStats.available],
      ["Cho kiem tra", inventoryStats.pending],
      ["Khong dat chat luong", inventoryStats.defective],
      [],
      ["IV. HOAT DONG KHO"],
      ["Tong so luong nhap", transactionStats.stockIn],
      ["Tong so luong xuat", transactionStats.stockOut],
      ["Tong luot kiem ke", stocktakeStats.total],
      ["Kiem ke khop", stocktakeStats.matched],
      ["Kiem ke thieu", stocktakeStats.shortage],
      ["Kiem ke thua", stocktakeStats.surplus],
      [],
      ["V. CHI TIET GIAO DICH"],
      ["Ma giao dich", "Loai giao dich", "San pham", "So luong", "Thoi gian"],
      ...transactions.map((item) => [
        item.id,
        item.type,
        item.product || item.sku || "",
        item.quantity,
        item.date,
      ]),
    ];

    const csvContent =
      "\uFEFF" +
      rows
        .map((row) =>
          row
            .map((cell) =>
              `"${String(cell ?? "").replace(/"/g, '""')}"`
            )
            .join(",")
        )
        .join("\r\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Bao_cao_ABC_MART_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const StatCard = ({ icon: Icon, label, value, note }) => (
    <div className="simple-stat-card">
      <div className="simple-stat-top">
        <span>{label}</span>
        <Icon size={19} />
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );

  return (
    <div className="reports-page">
      {/* TIÊU ĐỀ */}
      <div className="reports-header">
        <div>
          <h2>Báo cáo quản trị</h2>
          <p>
            Theo dõi tình hình hoạt động và hiệu quả vận hành ABC MART
          </p>
        </div>

        
<div className="report-header-actions">
  <div className="report-update">
    <Clock size={15} />
    Dữ liệu cập nhật theo hệ thống
  </div>

  <button
    type="button"
    className="report-export-button"
    onClick={exportReport}
  >
    <ArrowDownToLine size={17} />
    Xuất báo cáo
  </button>
</div>

      </div>

      {/* 4 CHỈ SỐ TỔNG QUAN */}
      <section className="report-overview">
        <StatCard
          icon={ClipboardList}
          label="Yêu cầu trả hàng"
          value={formatNumber(companyInfo.totalReturns)}
          note="Tổng số yêu cầu mô phỏng"
        />

        <StatCard
          icon={TrendingUp}
          label="Tỷ lệ trả hàng"
          value={`${companyInfo.returnRate}%`}
          note="Theo số liệu tổng hợp"
        />

        <StatCard
          icon={Package}
          label="Tổng tồn kho"
          value={formatNumber(inventoryStats.total)}
          note="Số lượng trong các lô WMS"
        />

        <StatCard
          icon={ArrowUpFromLine}
          label="Giao dịch kho"
          value={formatNumber(transactionStats.total)}
          note="Giao dịch đã ghi nhận"
        />
      </section>

      {/* TÌNH HÌNH ĐỔI TRẢ */}
      <section className="report-panel">
        <div className="report-panel-heading">
          <div>
            <h3>Tình hình xử lý đổi trả</h3>
            <p>Phân bổ yêu cầu theo trạng thái xử lý</p>
          </div>
          <ClipboardList size={20} />
        </div>

        <div className="return-progress-list">
          {returnItems.map((item) => (
            <div className="return-progress-item" key={item.label}>
              <div className="return-progress-label">
                <span>{item.label}</span>
                <strong>{formatNumber(item.value)}</strong>
              </div>

              <div className="return-progress-track">
                <div
                  className={`return-progress-bar ${item.color}`}
                  style={{
                    width: `${(Number(item.value || 0) / maxReturnValue) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="report-footnote">
          Số liệu lấy từ bảng tổng hợp RMS trong mockData.js.
        </div>
      </section>

      {/* TÌNH HÌNH TỒN KHO */}
      <section className="report-panel">
        <div className="report-panel-heading">
          <div>
            <h3>Tình hình tồn kho</h3>
            <p>Thống kê số lượng hàng hóa theo điều kiện tồn kho</p>
          </div>
          <Package size={20} />
        </div>

        <div className="inventory-summary-grid">
          <div className="inventory-summary-item">
            <span className="inventory-dot green" />
            <div>
              <small>Đủ điều kiện xuất</small>
              <strong>{formatNumber(inventoryStats.available)}</strong>
              <small>sản phẩm</small>
            </div>
          </div>

          <div className="inventory-summary-item">
            <span className="inventory-dot orange" />
            <div>
              <small>Chờ kiểm tra</small>
              <strong>{formatNumber(inventoryStats.pending)}</strong>
              <small>sản phẩm</small>
            </div>
          </div>

          <div className="inventory-summary-item">
            <span className="inventory-dot red" />
            <div>
              <small>Không đạt chất lượng</small>
              <strong>{formatNumber(inventoryStats.defective)}</strong>
              <small>sản phẩm</small>
            </div>
          </div>
        </div>

        <div className="report-footnote">
          Dữ liệu được lấy trực tiếp từ các lô hàng trong WMS. Hàng chờ
          kiểm tra và hàng không đạt chất lượng không được tính vào tồn
          đủ điều kiện xuất.
        </div>
      </section>

      {/* HOẠT ĐỘNG KHO */}
      <section className="report-panel">
        <div className="report-panel-heading">
          <div>
            <h3>Hoạt động kho</h3>
            <p>Tổng hợp giao dịch và kết quả kiểm kê</p>
          </div>
          <ClipboardCheck size={20} />
        </div>

        <div className="warehouse-activity-grid">
          <div className="warehouse-activity-item">
            <div className="activity-icon green">
              <ArrowDownToLine size={19} />
            </div>
            <div>
              <small>Tổng số lượng nhập</small>
              <strong>{formatNumber(transactionStats.stockIn)}</strong>
              <small>sản phẩm</small>
            </div>
          </div>

          <div className="warehouse-activity-item">
            <div className="activity-icon blue">
              <ArrowUpFromLine size={19} />
            </div>
            <div>
              <small>Tổng số lượng xuất</small>
              <strong>{formatNumber(transactionStats.stockOut)}</strong>
              <small>sản phẩm</small>
            </div>
          </div>

          <div className="warehouse-activity-item">
            <div className="activity-icon purple">
              <ClipboardCheck size={19} />
            </div>
            <div>
              <small>Tổng lượt kiểm kê</small>
              <strong>{formatNumber(stocktakeStats.total)}</strong>
              <small>lượt</small>
            </div>
          </div>
        </div>

        <div className="stocktake-result">
          <div>
            <CheckCircle size={16} />
            Khớp: <strong>{stocktakeStats.matched}</strong>
          </div>
          <div>
            <AlertTriangle size={16} />
            Thiếu: <strong>{stocktakeStats.shortage}</strong>
          </div>
          <div>
            <Package size={16} />
            Thừa: <strong>{stocktakeStats.surplus}</strong>
          </div>
        </div>
      </section>

      <div className="report-bottom-note">
        <Clock size={15} />
        Báo cáo sử dụng dữ liệu mô phỏng và dữ liệu phát sinh trong phiên
        hoạt động hiện tại của hệ thống.
      </div>
    </div>
  );
}

export default Reports;

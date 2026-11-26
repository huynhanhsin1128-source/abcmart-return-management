
import { useState } from "react";
import Login from "./Login";
import {
  LayoutDashboard,
  ClipboardList,
  Truck,
  Package,
  Wallet,
  Users,
  Menu,
  Bell,
  Search,
  CalendarDays,
  ArrowUpRight,
  ShoppingCart,
  MapPin,
  ArrowLeftRight,
  ClipboardCheck,
  AlertTriangle,
  ChartColumn,
  Boxes,
  LogOut,
  Settings as SettingsIcon,
} from "lucide-react";
import { Warehouse as WarehouseIcon } from "lucide-react";

import Returns from "./pages/Returns";
import Reports from "./pages/Reports";
import "./index.css";
import WarehousePage from "./pages/Warehouse";
import Inventory from "./pages/Inventory";
import FIFOFEFO from "./pages/FIFOFEFO";
import InventoryHistory from "./pages/InventoryHistory";
import InventoryStocktake from "./pages/InventoryStocktake";
import InventoryAlerts from "./pages/InventoryAlerts";
import InventoryLocations from "./pages/InventoryLocations";
import UsersPage from "./pages/Users";
import Settings from "./pages/Settings";

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  
  // Danh sách menu hệ thống dành cho Admin
  const menuGroups = [
    {
      title: "TỔNG QUAN",
      items: [
        { name: "Dashboard", icon: LayoutDashboard },
      ],
    },
    {
      title: "QUẢN LÝ HÀNG TRẢ LẠI (RMS)",
      items: [
        { name: "Quản lý đổi trả (RMS)", icon: ClipboardList },
      ],
    },
    {
      title: "QUẢN LÝ KHO HÀNG (WMS)",
      items: [
        { name: "Tiếp nhận và phân loại", icon: Boxes },
        { name: "Quản lý tồn kho", icon: WarehouseIcon },
        { name: "Vị trí lưu trữ", icon: MapPin },
        { name: "Luân chuyển FIFO/FEFO", icon: ArrowLeftRight },
        { name: "Lịch sử luân chuyển", icon: ClipboardList },
        { name: "Kiểm kê kho", icon: ClipboardCheck },
        { name: "Cảnh báo hàng hóa", icon: AlertTriangle },
      ],
    },
    {
      title: "BÁO CÁO QUẢN TRỊ",
      items: [
        { name: "Báo cáo quản trị", icon: ChartColumn },
      ],
    },
    {
      title: "QUẢN TRỊ HỆ THỐNG",
      items: [
        { name: "Nhân sự", icon: Users },
        { name: "Cài đặt", icon: SettingsIcon },
      ],
    },
  ];
if (!isAuthenticated) {
  return <Login onLogin={() => setIsAuthenticated(true)} />;
}
  // Tiêu đề phụ trên thanh đầu trang
  const getPageDescription = () => {
    if (activeMenu === "Dashboard") {
      return "Tổng quan hoạt động kinh doanh tại ABC Mart";
    }

    if (activeMenu === "Quản lý đổi trả (RMS)") {
      return "Tiếp nhận, phê duyệt và theo dõi yêu cầu trả hàng";
    }

    if (
      [
        "Tiếp nhận và phân loại",
        "Quản lý tồn kho",
        "Vị trí lưu trữ",
        "Luân chuyển FIFO/FEFO",
        "Lịch sử luân chuyển",
        "Kiểm kê kho",
        "Cảnh báo hàng hóa",
      ].includes(activeMenu)
    ) {
      return "Hệ thống quản lý kho hàng ABC Mart";
    }

    return "Hệ thống quản lý Logistics ABC Mart";
  };

  // Dashboard tổng quan
  const renderDashboard = () => (
    <section className="dashboard">
      <div className="welcome-section">
        <div>
          <h1>Tổng quan hệ thống</h1>
          <p>
            Theo dõi hoạt động đổi trả, kho hàng và vận chuyển tại ABC Mart.
          </p>
        </div>

        <div className="date-display">
          <CalendarDays size={18} />
          <span>Tháng 11, 2026</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Package size={23} />
          </div>
          <p>Sản phẩm</p>
          <h2>120</h2>
          <span>Tổng mã sản phẩm</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <ShoppingCart size={23} />
          </div>
          <p>Đơn hàng</p>
          <h2>1.000</h2>
          <span>Tổng đơn hàng trong kỳ</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <ClipboardList size={23} />
          </div>
          <p>Yêu cầu trả hàng</p>
          <h2>80</h2>
          <span>Tỷ lệ trả hàng 8%</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <WarehouseIcon size={23} />
          </div>
          <p>Lô sản phẩm</p>
          <h2>150</h2>
          <span>Tổng số lô hàng</span>
        </div>
      </div>

      <div className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Tình trạng xử lý yêu cầu trả hàng</h3>
              <p>Phân bổ 80 yêu cầu trong kỳ mô phỏng</p>
            </div>
            <span className="status-label">Tháng 11/2026</span>
          </div>

          <div className="progress-list">
            <div className="progress-item">
              <div className="progress-info">
                <span>Đã phê duyệt</span>
                <strong>40</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill green-fill" style={{ width: "50%" }} />
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-info">
                <span>Chờ phê duyệt</span>
                <strong>15</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill orange-fill" style={{ width: "18.75%" }} />
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-info">
                <span>Chờ kiểm tra</span>
                <strong>12</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill blue-fill" style={{ width: "15%" }} />
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-info">
                <span>Đã hoàn tất</span>
                <strong>8</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill green-fill" style={{ width: "10%" }} />
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-info">
                <span>Đã từ chối</span>
                <strong>5</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill orange-fill" style={{ width: "6.25%" }} />
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Thông tin mô phỏng</h3>
              <p>Quy mô dữ liệu ABC Mart</p>
            </div>
          </div>

          <div className="simulation-info">
            <div>
              <span>Ngành kinh doanh</span>
              <strong>Thực phẩm và sản phẩm từ sữa</strong>
            </div>
            <div>
              <span>Tổng đơn hàng</span>
              <strong>1.000 đơn</strong>
            </div>
            <div>
              <span>Tổng yêu cầu trả hàng</span>
              <strong>80 yêu cầu</strong>
            </div>
            <div>
              <span>Tỷ lệ trả hàng</span>
              <strong>8%</strong>
            </div>
            <div>
              <span>Tổng số lô</span>
              <strong>150 lô</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="panel table-panel">
        <div className="panel-heading">
          <div>
            <h3>Quy trình Reverse Logistics</h3>
            <p>Luồng xử lý hàng trả lại tại ABC Mart</p>
          </div>
        </div>

        <div className="process-overview">
          <div className="process-step">
            <span>01</span>
            <strong>Khách hàng</strong>
            <small>Gửi yêu cầu trả hàng</small>
          </div>
          <ArrowUpRight className="process-arrow" size={20} />
          <div className="process-step">
            <span>02</span>
            <strong>RMS</strong>
            <small>Tiếp nhận và phê duyệt</small>
          </div>
          <ArrowUpRight className="process-arrow" size={20} />
          <div className="process-step">
            <span>03</span>
            <strong>WMS</strong>
            <small>Kiểm tra và phân loại</small>
          </div>
          <ArrowUpRight className="process-arrow" size={20} />
          <div className="process-step">
            <span>04</span>
            <strong>TMS / ERP</strong>
            <small>Vận chuyển và tài chính</small>
          </div>
        </div>

        <button
          className="dashboard-link"
          onClick={() => setActiveMenu("Quản lý đổi trả (RMS)")}
        >
          Đi đến quản lý yêu cầu trả hàng
          <ArrowUpRight size={17} />
        </button>
      </div>

      <div className="footer-note">
        ABC Mart © 2026 - Reverse Logistics Management System
      </div>
    </section>
  );

  // Trang tạm thời cho các phân hệ chưa xây dựng
  const renderPlaceholder = () => (
    <div className="placeholder-page">
      <div className="placeholder-icon">
        <WarehouseIcon size={34} />
      </div>
      <h2>{activeMenu}</h2>
      <p>
        Phân hệ này đang trong quá trình xây dựng.
        Dữ liệu sẽ được mô phỏng theo nghiệp vụ ABC Mart.
      </p>
      <span>ABC Mart - Reverse Logistics Management System</span>
    </div>
  );

  // Hiển thị nội dung theo menu
 
// Hiển thị nội dung theo menu

const renderPage = () => {
  // Trang tổng quan
  if (activeMenu === "Dashboard") {
    return renderDashboard();
  }

  // Phân hệ quản lý đổi trả RMS
  if (activeMenu === "Quản lý đổi trả (RMS)") {
    return <Returns />;
  }
  // Phân hệ Báo cáo quản trị
if (activeMenu === "Báo cáo quản trị") {
  return <Reports />;
}
  

  // WMS - Tiếp nhận và kiểm tra hàng trả về
  if (activeMenu === "Tiếp nhận và phân loại") {
    return <WarehousePage />;
  }

  // WMS - Quản lý tồn kho
  if (activeMenu === "Quản lý tồn kho") {
    return <Inventory />;
  }
  // WMS - Vị trí lưu trữ
  if (activeMenu === "Vị trí lưu trữ") {
  return <InventoryLocations />;
  }

  // WMS - Luân chuyển FIFO/FEFO
  if (activeMenu === "Luân chuyển FIFO/FEFO") {
    return <FIFOFEFO />;
  }

  // WMS - Lịch sử luân chuyển
  if (activeMenu === "Lịch sử luân chuyển") {
    return <InventoryHistory />;
  }

  // WMS - Kiểm kê kho
  if (activeMenu === "Kiểm kê kho") {
    return <InventoryStocktake />;
  }

  // WMS - Cảnh báo hàng hóa
  if (activeMenu === "Cảnh báo hàng hóa") {
    return <InventoryAlerts />;
  }

 if (activeMenu === "Báo cáo quản trị") {
  return <Reports />;
}
if (activeMenu === "Cài đặt") return <Settings />;
if (activeMenu === "Nhân sự") return <UsersPage />;

  return renderPlaceholder();
};



  return (
    <div className={`app-container ${sidebarOpen ? "" : "sidebar-collapsed"}`}>
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">ABC</div>
          <h2>MART</h2>
        </div>

        <nav className="sidebar-navigation">
          {menuGroups.map((group) => (
            <div className="menu-group" key={group.title}>
              <div className="menu-title">{group.title}</div>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    className={`menu-item ${
                      activeMenu === item.name ? "active" : ""
                    }`}
                    onClick={() => setActiveMenu(item.name)}
                    title={item.name}
                  >
                    <Icon size={19} />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <strong>ABC Mart System</strong>
          <span>Version 1.0.0</span>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              title="Thu gọn thanh điều hướng"
            >
              <Menu size={21} />
            </button>

            <div>
              <h2>{activeMenu}</h2>
              <p>{getPageDescription()}</p>
            </div>
          </div>

          <div className="topbar-right">
            <button className="icon-button" title="Tìm kiếm">
              <Search size={20} />
            </button>

            <button className="icon-button notification" title="Thông báo">
              <Bell size={20} />
              <span />
            </button>
            <button
  className="icon-button"
  title="Đăng xuất"
  onClick={() => {
    setIsAuthenticated(false);
    setActiveMenu("Dashboard");
  }}
>
  <LogOut size={20} />
</button>

            <div className="user-profile">
              <div className="avatar">HA</div>
              <div>
                <strong>Quản trị viên</strong>
                <span>Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="page-content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
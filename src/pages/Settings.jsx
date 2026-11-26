
import { useState } from "react";
import {
  Building2,
  UserRound,
  ShieldCheck,
  Bell,
  Save,
  LockKeyhole,
} from "lucide-react";
import "./Settings.css";

function Settings() {
  const [activeTab, setActiveTab] = useState("company");
  const [savedMessage, setSavedMessage] = useState("");

  const [company, setCompany] = useState({
    name: "ABC MART",
    description: "Doanh nghiệp bán lẻ thực phẩm và sản phẩm từ sữa",
    email: "contact@abcmart.vn",
    phone: "02812345678",
    address: "Thành phố Hồ Chí Minh",
  });

  const [account, setAccount] = useState({
    username: "admin",
    fullName: "Quản trị viên hệ thống",
    email: "admin@abcmart.vn",
  });

  const [notifications, setNotifications] = useState({
    returnRequest: true,
    inventoryWarning: true,
    nearExpiry: true,
    systemUpdate: false,
  });

  const [security, setSecurity] = useState({
    confirmDelete: true,
    sessionWarning: true,
  });

  const handleSave = () => {
    setSavedMessage("Đã lưu cài đặt thành công!");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const tabs = [
    { id: "company", label: "Thông tin doanh nghiệp", icon: Building2 },
    { id: "account", label: "Tài khoản quản trị", icon: UserRound },
    { id: "security", label: "Bảo mật và phân quyền", icon: ShieldCheck },
    { id: "notifications", label: "Thông báo", icon: Bell },
  ];

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h2>Cài đặt hệ thống</h2>
          <p>Quản lý thông tin và cấu hình hoạt động ABC MART.</p>
        </div>
      </div>

      <div className="settings-layout">
        <div className="settings-sidebar">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                className={activeTab === tab.id ? "active" : ""}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="settings-content">
          {activeTab === "company" && (
            <section className="settings-section">
              <div className="settings-section-heading">
                <Building2 size={21} />
                <div>
                  <h3>Thông tin doanh nghiệp</h3>
                  <p>Thông tin cơ bản của hệ thống ABC MART.</p>
                </div>
              </div>

              <label>Tên doanh nghiệp</label>
              <input
                value={company.name}
                onChange={(e) =>
                  setCompany({ ...company, name: e.target.value })
                }
              />

              <label>Mô tả hoạt động</label>
              <textarea
                value={company.description}
                onChange={(e) =>
                  setCompany({ ...company, description: e.target.value })
                }
              />

              <label>Email liên hệ</label>
              <input
                value={company.email}
                onChange={(e) =>
                  setCompany({ ...company, email: e.target.value })
                }
              />

              <label>Số điện thoại</label>
              <input
                value={company.phone}
                onChange={(e) =>
                  setCompany({ ...company, phone: e.target.value })
                }
              />

              <label>Địa chỉ</label>
              <input
                value={company.address}
                onChange={(e) =>
                  setCompany({ ...company, address: e.target.value })
                }
              />
            </section>
          )}

          {activeTab === "account" && (
            <section className="settings-section">
              <div className="settings-section-heading">
                <UserRound size={21} />
                <div>
                  <h3>Tài khoản quản trị</h3>
                  <p>Thông tin tài khoản đang đăng nhập hệ thống.</p>
                </div>
              </div>

              <label>Tên đăng nhập</label>
              <input value={account.username} disabled />

              <label>Họ và tên</label>
              <input
                value={account.fullName}
                onChange={(e) =>
                  setAccount({ ...account, fullName: e.target.value })
                }
              />

              <label>Email</label>
              <input
                type="email"
                value={account.email}
                onChange={(e) =>
                  setAccount({ ...account, email: e.target.value })
                }
              />

              <div className="settings-info">
                <LockKeyhole size={17} />
                Mật khẩu hiện được quản lý trong chức năng đăng nhập mô phỏng.
              </div>
            </section>
          )}

          {activeTab === "security" && (
            <section className="settings-section">
              <div className="settings-section-heading">
                <ShieldCheck size={21} />
                <div>
                  <h3>Bảo mật và phân quyền</h3>
                  <p>Các nguyên tắc kiểm soát thao tác người dùng.</p>
                </div>
              </div>

              <div className="settings-option">
                <div>
                  <strong>Xác nhận trước khi xóa</strong>
                  <p>Yêu cầu xác nhận trước khi xóa dữ liệu.</p>
                </div>
                <input
                  type="checkbox"
                  checked={security.confirmDelete}
                  onChange={(e) =>
                    setSecurity({
                      ...security,
                      confirmDelete: e.target.checked,
                    })
                  }
                />
              </div>

              <div className="settings-option">
                <div>
                  <strong>Cảnh báo phiên đăng nhập</strong>
                  <p>Hiển thị cảnh báo liên quan đến phiên làm việc.</p>
                </div>
                <input
                  type="checkbox"
                  checked={security.sessionWarning}
                  onChange={(e) =>
                    setSecurity({
                      ...security,
                      sessionWarning: e.target.checked,
                    })
                  }
                />
              </div>

              <div className="settings-role-list">
                <h4>Danh sách vai trò hệ thống</h4>
                <div><strong>Admin</strong><span>Toàn quyền quản trị</span></div>
                <div><strong>Quản lý kho</strong><span>Quản lý các chức năng WMS</span></div>
                <div><strong>Nhân viên kho</strong><span>Tiếp nhận, kiểm kê và xử lý hàng hóa</span></div>
                <div><strong>Nhân viên đổi trả</strong><span>Tiếp nhận và xử lý yêu cầu trả hàng</span></div>
              </div>
            </section>
          )}

          {activeTab === "notifications" && (
            <section className="settings-section">
              <div className="settings-section-heading">
                <Bell size={21} />
                <div>
                  <h3>Cài đặt thông báo</h3>
                  <p>Lựa chọn các thông báo cần hiển thị trên hệ thống.</p>
                </div>
              </div>

              {[
                ["returnRequest", "Yêu cầu trả hàng mới", "Thông báo khi có yêu cầu trả hàng."],
                ["inventoryWarning", "Cảnh báo tồn kho", "Thông báo khi hàng hóa có mức tồn kho thấp."],
                ["nearExpiry", "Cảnh báo hàng cận hạn", "Thông báo khi sản phẩm sắp hết hạn sử dụng."],
                ["systemUpdate", "Cập nhật hệ thống", "Thông báo khi có thay đổi cấu hình hệ thống."],
              ].map(([key, title, description]) => (
                <div className="settings-option" key={key}>
                  <div>
                    <strong>{title}</strong>
                    <p>{description}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications[key]}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        [key]: e.target.checked,
                      })
                    }
                  />
                </div>
              ))}
            </section>
          )}

          <div className="settings-footer">
            {savedMessage && (
              <span className="settings-success">{savedMessage}</span>
            )}

            <button onClick={handleSave}>
              <Save size={17} />
              Lưu cài đặt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;

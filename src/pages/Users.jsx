
import { useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  X,
  ShieldCheck,
} from "lucide-react";
import "./Users.css";

const initialEmployees = [
  {
    id: "NV001",
    name: "Nguyễn Văn An",
    email: "an@abcmart.vn",
    phone: "0901234567",
    department: "Quản lý",
    role: "Admin",
    status: "Đang làm",
  },
  {
    id: "NV002",
    name: "Trần Thị Mai",
    email: "mai@abcmart.vn",
    phone: "0912345678",
    department: "Kho hàng",
    role: "Quản lý kho",
    status: "Đang làm",
  },
  {
    id: "NV003",
    name: "Lê Minh Tuấn",
    email: "tuan@abcmart.vn",
    phone: "0923456789",
    department: "Kho hàng",
    role: "Nhân viên kho",
    status: "Đang làm",
  },
  {
    id: "NV004",
    name: "Phạm Thu Hà",
    email: "ha@abcmart.vn",
    phone: "0934567890",
    department: "Đổi trả",
    role: "Nhân viên đổi trả",
    status: "Tạm nghỉ",
  },
];

function UsersPage() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [keyword, setKeyword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    department: "Kho hàng",
    role: "Nhân viên kho",
    status: "Đang làm",
  };

  const [form, setForm] = useState(emptyForm);

  const filteredEmployees = employees.filter((employee) =>
    `${employee.id} ${employee.name} ${employee.email} ${employee.department}`
      .toLowerCase()
      .includes(keyword.toLowerCase())
  );

  const openAddModal = () => {
    setEditingEmployee(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (employee) => {
    setEditingEmployee(employee);
    setForm({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      role: employee.role,
      status: employee.status,
    });
    setShowModal(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      alert("Vui lòng nhập họ tên và email nhân viên.");
      return;
    }

    if (editingEmployee) {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === editingEmployee.id
            ? { ...employee, ...form }
            : employee
        )
      );
    } else {
      const newEmployee = {
        ...form,
        id: `NV${String(Date.now()).slice(-5)}`,
      };
      setEmployees((current) => [...current, newEmployee]);
    }

    setShowModal(false);
    setForm(emptyForm);
  };

  const deleteEmployee = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa nhân viên này?")) {
      setEmployees((current) =>
        current.filter((employee) => employee.id !== id)
      );
    }
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <div>
          <h2>Quản lý nhân sự</h2>
          <p>Quản lý thông tin nhân viên và vai trò trong hệ thống ABC MART.</p>
        </div>

        <button className="user-add-button" onClick={openAddModal}>
          <UserPlus size={17} />
          Thêm nhân viên
        </button>
      </div>

      <div className="users-stat-grid">
        <div className="user-stat-card">
          <Users size={22} />
          <div>
            <span>Tổng nhân viên</span>
            <strong>{employees.length}</strong>
          </div>
        </div>

        <div className="user-stat-card">
          <ShieldCheck size={22} />
          <div>
            <span>Đang làm việc</span>
            <strong>
              {employees.filter((item) => item.status === "Đang làm").length}
            </strong>
          </div>
        </div>

        <div className="user-stat-card">
          <Users size={22} />
          <div>
            <span>Tạm nghỉ</span>
            <strong>
              {employees.filter((item) => item.status === "Tạm nghỉ").length}
            </strong>
          </div>
        </div>
      </div>

      <div className="users-table-panel">
        <div className="users-toolbar">
          <h3>Danh sách nhân viên</h3>
          <div className="users-search">
            <Search size={17} />
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Tìm mã, tên hoặc phòng ban..."
            />
          </div>
        </div>

        <div className="users-table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>Mã nhân viên</th>
                <th>Họ và tên</th>
                <th>Liên hệ</th>
                <th>Phòng ban</th>
                <th>Vai trò</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td className="user-name">{employee.name}</td>
                  <td>
                    <div>{employee.email}</div>
                    <small>{employee.phone}</small>
                  </td>
                  <td>{employee.department}</td>
                  <td>{employee.role}</td>
                  <td>
                    <span
                      className={`user-status ${
                        employee.status === "Đang làm" ? "active" : "paused"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>
                  <td>
                    <div className="user-actions">
                      <button
                        type="button"
                        title="Chỉnh sửa"
                        onClick={() => openEditModal(employee)}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        title="Xóa"
                        onClick={() => deleteEmployee(employee.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="7" className="users-empty">
                    Không tìm thấy nhân viên phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="user-modal-overlay">
          <div className="user-modal">
            <div className="user-modal-header">
              <h3>
                {editingEmployee ? "Cập nhật nhân viên" : "Thêm nhân viên"}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Họ và tên *</label>
              <input
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Nhập họ và tên"
                required
              />

              <label>Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                placeholder="example@abcmart.vn"
                required
              />

              <label>Số điện thoại</label>
              <input
                value={form.phone}
                onChange={(event) =>
                  setForm({ ...form, phone: event.target.value })
                }
                placeholder="Nhập số điện thoại"
              />

              <label>Phòng ban</label>
              <select
                value={form.department}
                onChange={(event) =>
                  setForm({ ...form, department: event.target.value })
                }
              >
                <option>Quản lý</option>
                <option>Kho hàng</option>
                <option>Đổi trả</option>
                <option>Kế toán</option>
              </select>

              <label>Vai trò</label>
              <select
                value={form.role}
                onChange={(event) =>
                  setForm({ ...form, role: event.target.value })
                }
              >
                <option>Admin</option>
                <option>Quản lý kho</option>
                <option>Nhân viên kho</option>
                <option>Nhân viên đổi trả</option>
              </select>

              <label>Trạng thái</label>
              <select
                value={form.status}
                onChange={(event) =>
                  setForm({ ...form, status: event.target.value })
                }
              >
                <option>Đang làm</option>
                <option>Tạm nghỉ</option>
                <option>Đã nghỉ</option>
              </select>

              <div className="user-modal-actions">
                <button
                  type="button"
                  className="user-cancel-button"
                  onClick={() => setShowModal(false)}
                >
                  Hủy
                </button>
                <button type="submit" className="user-save-button">
                  Lưu thông tin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersPage;

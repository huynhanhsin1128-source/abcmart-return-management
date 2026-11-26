
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  ClipboardList,
  RotateCcw,
  X,
  Package,
  User,
  CalendarDays,
  FileText,
} from "lucide-react";

import { returnRequests, returnSummary } from "../data/mockData";
import ReturnQRCode from "../ReturnQRCode";
import "./Returns.css";

function Returns() {
  const [requests, setRequests] = useState(returnRequests);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tất cả");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [lookupCode, setLookupCode] = useState("");
const [lookupMessage, setLookupMessage] = useState("");

  const [newRequest, setNewRequest] = useState({
    orderId: "",
    customer: "",
    product: "",
    quantity: 1,
    reason: "Bao bì sản phẩm bị hư hỏng",
  });

  const statuses = [
    "Tất cả",
    "Chờ phê duyệt",
    "Đã phê duyệt",
    "Đã từ chối",
    "Chờ tiếp nhận",
    "Đang kiểm tra",
  ];

  // Tìm kiếm và lọc yêu cầu
  const filteredRequests = useMemo(() => {
    return requests.filter((item) => {
      const keyword = searchTerm.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(keyword) ||
        item.orderId.toLowerCase().includes(keyword) ||
        item.customer.toLowerCase().includes(keyword) ||
        item.product.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "Tất cả" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, searchTerm, statusFilter]);

  // Tra cứu yêu cầu trả hàng bằng mã
  const handleLookupRequest = (event) => {
    event.preventDefault();

    const code = lookupCode.trim().toUpperCase();

    if (!code) {
      setLookupMessage("Vui lòng nhập mã yêu cầu trả hàng.");
      return;
    }

    const foundRequest = requests.find(
      (item) => item.id.toUpperCase() === code
    );

    if (foundRequest) {
      setLookupMessage("");
      setSelectedRequest(foundRequest);
    } else {
      setLookupMessage(
        `Không tìm thấy yêu cầu trả hàng có mã ${code}.`
      );
      setSelectedRequest(null);
    }
  };

  // Phê duyệt yêu cầu
  const approveRequest = (id) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn phê duyệt yêu cầu ${id}?`
    );

    if (!confirmed) return;

    setRequests((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status: "Đã phê duyệt" }
          : item
      )
    );

    setSelectedRequest(null);
  };

  // Từ chối yêu cầu
  const rejectRequest = (id) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn từ chối yêu cầu ${id}?`
    );

    if (!confirmed) return;

    setRequests((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status: "Đã từ chối" }
          : item
      )
    );

    setSelectedRequest(null);
  };

  // Tạo yêu cầu trả hàng mới
  const handleCreateRequest = (event) => {
    event.preventDefault();

    const request = {
      id: `RT${String(Date.now()).slice(-5)}`,
      orderId: newRequest.orderId.trim(),
      customer: newRequest.customer.trim(),
      product: newRequest.product.trim(),
      quantity: Number(newRequest.quantity),
      reason: newRequest.reason,
      date: new Date().toISOString().slice(0, 10),
      status: "Chờ phê duyệt",
    };

    setRequests((current) => [request, ...current]);

    setNewRequest({
      orderId: "",
      customer: "",
      product: "",
      quantity: 1,
      reason: "Bao bì sản phẩm bị hư hỏng",
    });

    setShowCreateForm(false);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Đã phê duyệt":
        return "approved";
      case "Đã từ chối":
        return "rejected";
      case "Chờ tiếp nhận":
        return "waiting";
      case "Đang kiểm tra":
        return "checking";
      default:
        return "pending";
    }
  };

  const pendingCount = requests.filter(
    (item) => item.status === "Chờ phê duyệt"
  ).length;

  const approvedCount = requests.filter(
    (item) => item.status === "Đã phê duyệt"
  ).length;

  const rejectedCount = requests.filter(
    (item) => item.status === "Đã từ chối"
  ).length;

  const canApprove = (status) => status === "Chờ phê duyệt";

  return (
    <div className="returns-page">
      {/* Tiêu đề trang */}
      <div className="returns-heading">
        <div>
          <div className="breadcrumb">
            Reverse Logistics <span>/</span> RMS
          </div>
          <h1>Quản lý yêu cầu trả hàng</h1>
          <p>
            Tiếp nhận, phê duyệt và theo dõi yêu cầu trả hàng từ khách hàng.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowCreateForm(true)}
        >
          <Plus size={18} />
          Tạo yêu cầu trả hàng
        </button>
      </div>

      {/* Các thẻ thống kê */}
      <div className="return-stats">
        <div className="return-stat-card">
          <div className="stat-icon blue">
            <ClipboardList size={22} />
          </div>
          <div>
            <span>Tổng yêu cầu</span>
            <h2>{returnSummary.total}</h2>
            <small>Trong kỳ mô phỏng</small>
          </div>
        </div>

        <div className="return-stat-card">
          <div className="stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <span>Chờ phê duyệt</span>
            <h2>{returnSummary.pendingApproval}</h2>
            <small>Đang chờ xử lý</small>
          </div>
        </div>

        <div className="return-stat-card">
          <div className="stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Đã phê duyệt</span>
            <h2>{returnSummary.approved}</h2>
            <small>Được chấp nhận trả hàng</small>
          </div>
        </div>

        <div className="return-stat-card">
          <div className="stat-icon red">
            <XCircle size={22} />
          </div>
          <div>
            <span>Đã từ chối</span>
            <h2>{returnSummary.rejected}</h2>
            <small>Không đủ điều kiện</small>
          </div>
        </div>
      </div>

  {/* TRA CỨU YÊU CẦU TRẢ HÀNG BẰNG MÃ QR */}
  <div className="return-lookup-card">
    <div className="return-lookup-heading">
      <div>
        <h2>Tra cứu yêu cầu trả hàng</h2>
        <p>
          Nhập mã yêu cầu hoặc mã QR để tìm thông tin trả hàng.
        </p>
      </div>
    </div>

    <form
      className="return-lookup-form"
      onSubmit={handleLookupRequest}
    >
      <div className="search-box">
        <Search size={18} />

        <input
          type="text"
          placeholder="Nhập mã yêu cầu, ví dụ: RT0002"
          value={lookupCode}
          onChange={(event) => {
            setLookupCode(event.target.value);
            setLookupMessage("");
          }}
        />
      </div>

      <button type="submit" className="primary-button">
        <Search size={17} />
        Tra cứu
      </button>
    </form>

    {lookupMessage && (
      <p className="lookup-message">
        {lookupMessage}
      </p>
    )}
  </div>

      {/* Bảng yêu cầu trả hàng */}
      <div className="returns-table-card">
        <div className="table-heading">
          <div>
            <h2>Danh sách yêu cầu trả hàng</h2>
            <p>Quản lý và cập nhật trạng thái yêu cầu từ khách hàng.</p>
          </div>
          <span className="record-count">
            {filteredRequests.length} bản ghi minh họa
          </span>
        </div>

        {/* Tìm kiếm và lọc */}
        <div className="return-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Tìm mã yêu cầu, đơn hàng, khách hàng..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Bảng dữ liệu */}
        <div className="table-responsive">
          <table className="returns-table">
            <thead>
              <tr>
                <th>Mã yêu cầu</th>
                <th>Đơn hàng</th>
                <th>Khách hàng</th>
                <th>Sản phẩm</th>
                <th>Số lượng</th>
                <th>Ngày yêu cầu</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((item) => (
                <tr key={item.id}>
                  <td className="request-id">{item.id}</td>
                  <td>{item.orderId}</td>
                  <td>{item.customer}</td>
                  <td>{item.product}</td>
                  <td>{item.quantity}</td>
                  <td>{item.date}</td>
                  <td>
                    <span
                      className={`status-badge ${getStatusClass(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="icon-button"
                      title="Xem chi tiết"
                      onClick={() => setSelectedRequest(item)}
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="8" className="empty-table">
                    Không tìm thấy yêu cầu trả hàng phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>
            Đang hiển thị {filteredRequests.length} trên {requests.length} bản ghi
            minh họa
          </span>
          <button
            className="reset-button"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("Tất cả");
            }}
          >
            <RotateCcw size={15} />
            Xóa bộ lọc
          </button>
        </div>
      </div>

      {/* Ghi chú nghiệp vụ */}
      <div className="returns-note">
        <div className="note-icon">
          <Package size={21} />
        </div>
        <div>
          <strong>Lưu ý quy trình RMS – WMS</strong>
          <p>
            Yêu cầu được RMS phê duyệt sẽ chuyển sang bước tiếp nhận và kiểm
            tra tại WMS. Hàng trả lại chưa được kiểm tra không được tự động
            cộng vào tồn kho có thể bán.
          </p>
        </div>
      </div>

      {/* Hộp thoại tạo yêu cầu */}
      {showCreateForm && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowCreateForm(false);
            }
          }}
        >
          <div className="modal-card">
            <div className="modal-heading">
              <div>
                <h2>Tạo yêu cầu trả hàng</h2>
                <p>Nhập thông tin yêu cầu từ khách hàng.</p>
              </div>
              <button
                className="icon-button"
                onClick={() => setShowCreateForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateRequest}>
              <label>Mã đơn hàng</label>
              <input
                required
                value={newRequest.orderId}
                onChange={(event) =>
                  setNewRequest({
                    ...newRequest,
                    orderId: event.target.value,
                  })
                }
                placeholder="Ví dụ: DH0009"
              />

              <label>Tên khách hàng</label>
              <input
                required
                value={newRequest.customer}
                onChange={(event) =>
                  setNewRequest({
                    ...newRequest,
                    customer: event.target.value,
                  })
                }
                placeholder="Nhập tên khách hàng"
              />

              <label>Sản phẩm trả hàng</label>
              <input
                required
                value={newRequest.product}
                onChange={(event) =>
                  setNewRequest({
                    ...newRequest,
                    product: event.target.value,
                  })
                }
                placeholder="Nhập tên sản phẩm"
              />

              <label>Số lượng</label>
              <input
                required
                type="number"
                min="1"
                value={newRequest.quantity}
                onChange={(event) =>
                  setNewRequest({
                    ...newRequest,
                    quantity: event.target.value,
                  })
                }
              />

              <label>Lý do trả hàng</label>
              <select
                value={newRequest.reason}
                onChange={(event) =>
                  setNewRequest({
                    ...newRequest,
                    reason: event.target.value,
                  })
                }
              >
                <option>Bao bì sản phẩm bị hư hỏng</option>
                <option>Giao sai sản phẩm</option>
                <option>Sản phẩm có dấu hiệu bất thường</option>
                <option>Sản phẩm gần hết hạn</option>
                <option>Khách hàng thay đổi nhu cầu</option>
                <option>Không đáp ứng yêu cầu chất lượng</option>
              </select>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowCreateForm(false)}
                >
                  Hủy
                </button>
                <button type="submit" className="primary-button">
                  <Plus size={17} />
                  Tạo yêu cầu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Hộp thoại xem chi tiết */}
      {selectedRequest && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedRequest(null);
            }
          }}
        >
          <div className="modal-card">
            <div className="modal-heading">
              <div>
                <h2>Chi tiết yêu cầu {selectedRequest.id}</h2>
                <p>Thông tin tiếp nhận và xử lý yêu cầu trả hàng.</p>
              </div>
              <button
                className="icon-button"
                onClick={() => setSelectedRequest(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="detail-list">
              <div>
                <User size={17} />
                <span>Khách hàng</span>
                <strong>{selectedRequest.customer}</strong>
              </div>
              <div>
                <FileText size={17} />
                <span>Mã đơn hàng</span>
                <strong>{selectedRequest.orderId}</strong>
              </div>
              <div>
                <Package size={17} />
                <span>Sản phẩm</span>
                <strong>{selectedRequest.product}</strong>
              </div>
              <div>
                <ClipboardList size={17} />
                <span>Số lượng</span>
                <strong>{selectedRequest.quantity}</strong>
              </div>
              <div>
                <CalendarDays size={17} />
                <span>Ngày yêu cầu</span>
                <strong>{selectedRequest.date}</strong>
              </div>
              <div>
                <FileText size={17} />
                <span>Lý do trả hàng</span>
                <strong>{selectedRequest.reason}</strong>
              </div>
            </div>

            <div className="detail-status">
              <span>Trạng thái hiện tại</span>
              <span
                className={`status-badge ${getStatusClass(selectedRequest.status)}`}
              >
                {selectedRequest.status}
              </span>
            </div>
            <p style={{ color: "red" }}>
  ĐÃ GỌI COMPONENT QR
</p>
            {/* MÃ QR YÊU CẦU TRẢ HÀNG */}
<div className="return-qr-section">
  <ReturnQRCode returnId={selectedRequest.id} />
</div>

            {canApprove(selectedRequest.status) ? (
              <div className="modal-actions">
                <button
                  className="secondary-button danger-button"
                  onClick={() => rejectRequest(selectedRequest.id)}
                >
                  <XCircle size={17} />
                  Từ chối
                </button>
                <button
                  className="primary-button"
                  onClick={() => approveRequest(selectedRequest.id)}
                >
                  <CheckCircle size={17} />
                  Phê duyệt
                </button>
              </div>
            ) : (
              <div className="modal-actions">
                <button
                  className="secondary-button"
                  onClick={() => setSelectedRequest(null)}
                >
                  Đóng
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Returns;
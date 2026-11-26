
/* =========================================
   ABC MART - MOCK DATA
   Dữ liệu giả định phục vụ tiểu luận MIS
   ========================================= */

// 1. THÔNG TIN TỔNG QUAN DOANH NGHIỆP
export const companyInfo = {
  name: "ABC MART",
  description: "Doanh nghiệp bán lẻ thực phẩm và sản phẩm từ sữa",
  totalProducts: 120,
  totalOrders: 1000,
  totalReturns: 80,
  totalLots: 150,
  returnRate: 8,
};

// 2. DANH MỤC SẢN PHẨM
// Đây là dữ liệu minh họa, không phải toàn bộ 120 SKU.
export const products = [
  {
    id: "SP001",
    sku: "MILK001",
    name: "Sữa tươi Vinamilk 100%",
    category: "Sữa tươi",
    unit: "Hộp",
    price: 32000,
    stock: 450,
    status: "Đang kinh doanh",
  },
  {
    id: "SP002",
    sku: "MILK002",
    name: "Sữa tươi TH True Milk",
    category: "Sữa tươi",
    unit: "Hộp",
    price: 35000,
    stock: 380,
    status: "Đang kinh doanh",
  },
  {
    id: "SP003",
    sku: "YOG001",
    name: "Sữa chua có đường",
    category: "Sữa chua",
    unit: "Lốc",
    price: 28000,
    stock: 320,
    status: "Đang kinh doanh",
  },
  {
    id: "SP004",
    sku: "CHEESE001",
    name: "Phô mai lát",
    category: "Phô mai",
    unit: "Gói",
    price: 52000,
    stock: 180,
    status: "Đang kinh doanh",
  },
  {
    id: "SP005",
    sku: "MILK003",
    name: "Sữa đặc có đường",
    category: "Sữa đặc",
    unit: "Lon",
    price: 27000,
    stock: 250,
    status: "Đang kinh doanh",
  },
  {
    id: "SP006",
    sku: "YOG002",
    name: "Sữa chua uống",
    category: "Sữa chua",
    unit: "Chai",
    price: 12000,
    stock: 500,
    status: "Đang kinh doanh",
  },
  {
    id: "SP007",
    sku: "BUTTER001",
    name: "Bơ lạt",
    category: "Bơ và chế phẩm",
    unit: "Hộp",
    price: 65000,
    stock: 90,
    status: "Đang kinh doanh",
  },
  {
    id: "SP008",
    sku: "MILK004",
    name: "Sữa hạt",
    category: "Sữa thực vật",
    unit: "Hộp",
    price: 39000,
    stock: 210,
    status: "Đang kinh doanh",
  },
];

// 3. ĐƠN HÀNG
// Dữ liệu minh họa cho 8 đơn hàng trong tổng số 1.000 đơn.
export const orders = [
  {
    id: "DH0001",
    customer: "Nguyễn Minh Anh",
    date: "2026-11-18",
    total: 320000,
    status: "Hoàn thành",
  },
  {
    id: "DH0002",
    customer: "Trần Hoàng Nam",
    date: "2026-11-18",
    total: 450000,
    status: "Hoàn thành",
  },
  {
    id: "DH0003",
    customer: "Lê Thu Hà",
    date: "2026-11-19",
    total: 215000,
    status: "Đang giao",
  },
  {
    id: "DH0004",
    customer: "Phạm Quốc Bảo",
    date: "2026-11-19",
    total: 180000,
    status: "Hoàn thành",
  },
  {
    id: "DH0005",
    customer: "Nguyễn Ngọc Lan",
    date: "2026-11-20",
    total: 520000,
    status: "Hoàn thành",
  },
  {
    id: "DH0006",
    customer: "Đỗ Thành Đạt",
    date: "2026-11-20",
    total: 275000,
    status: "Đang giao",
  },
  {
    id: "DH0007",
    customer: "Vũ Khánh Linh",
    date: "2026-11-20",
    total: 390000,
    status: "Hoàn thành",
  },
  {
    id: "DH0008",
    customer: "Bùi Đức Anh",
    date: "2026-11-21",
    total: 165000,
    status: "Hoàn thành",
  },
];

// 4. YÊU CẦU TRẢ HÀNG
// 8 bản ghi minh họa trong tổng số 80 yêu cầu.
export const returnRequests = [
  {
    id: "RT0001",
    orderId: "DH0001",
    customer: "Nguyễn Minh Anh",
    date: "2026-11-18",
    reason: "Bao bì sản phẩm bị hư hỏng",
    product: "Sữa tươi Vinamilk 100%",
    quantity: 2,
    status: "Chờ phê duyệt",
  },
  {
    id: "RT0002",
    orderId: "DH0002",
    customer: "Trần Hoàng Nam",
    date: "2026-11-18",
    reason: "Giao sai sản phẩm",
    product: "Sữa chua có đường",
    quantity: 3,
    status: "Đã phê duyệt",
  },
  {
    id: "RT0003",
    orderId: "DH0003",
    customer: "Lê Thu Hà",
    date: "2026-11-19",
    reason: "Sản phẩm có dấu hiệu bất thường",
    product: "Sữa tươi TH True Milk",
    quantity: 1,
    status: "Chờ tiếp nhận",
  },
  {
    id: "RT0004",
    orderId: "DH0004",
    customer: "Phạm Quốc Bảo",
    date: "2026-11-19",
    reason: "Khách hàng thay đổi nhu cầu",
    product: "Sữa đặc có đường",
    quantity: 2,
    status: "Đã từ chối",
  },
  {
    id: "RT0005",
    orderId: "DH0005",
    customer: "Nguyễn Ngọc Lan",
    date: "2026-11-20",
    reason: "Bao bì sản phẩm bị móp",
    product: "Phô mai lát",
    quantity: 1,
    status: "Đang kiểm tra",
  },
  {
    id: "RT0006",
    orderId: "DH0006",
    customer: "Đỗ Thành Đạt",
    date: "2026-11-20",
    reason: "Giao sai sản phẩm",
    product: "Sữa hạt",
    quantity: 2,
    status: "Đã phê duyệt",
  },
  {
    id: "RT0007",
    orderId: "DH0007",
    customer: "Vũ Khánh Linh",
    date: "2026-11-20",
    reason: "Sản phẩm gần hết hạn",
    product: "Sữa chua uống",
    quantity: 4,
    status: "Chờ phê duyệt",
  },
  {
    id: "RT0008",
    orderId: "DH0008",
    customer: "Bùi Đức Anh",
    date: "2026-11-21",
    reason: "Sản phẩm có dấu hiệu bất thường",
    product: "Bơ lạt",
    quantity: 1,
    status: "Đã phê duyệt",
  },
];

// 5. LÔ SẢN PHẨM
// Dữ liệu minh họa cho 6 lô trong tổng số 150 lô.
export const productLots = [
  {
  id: "LOT001",
  sku: "MILK001",
  product: "Sữa tươi Vinamilk 100%",
  receivedDate: "2026-11-01",
  expiryDate: "2026-12-15",
  quantity: 200,
  location: "A01-01",
  status: "Đạt chất lượng",
  qualityStatus: "Đạt chất lượng",
  inventoryStatus: "Khả dụng"
},
{
  id: "LOT002",
  sku: "MILK002",
  product: "Sữa tươi TH True Milk",
  receivedDate: "2026-11-05",
  expiryDate: "2026-12-10",
  quantity: 150,
  location: "A01-02",
  status: "Đạt chất lượng",
  qualityStatus: "Đạt chất lượng",
  inventoryStatus: "Khả dụng"
},
{
  id: "LOT003",
  sku: "YOG001",
  product: "Sữa chua có đường",
  receivedDate: "2026-11-10",
  expiryDate: "2026-11-28",
  quantity: 100,
  location: "B01-01",
  status: "Cận hạn",
  qualityStatus: "Chờ kiểm tra",
  inventoryStatus: "Chờ kiểm tra"
},
{
  id: "LOT004",
  sku: "CHEESE001",
  product: "Phô mai lát",
  receivedDate: "2026-11-12",
  expiryDate: "2027-01-15",
  quantity: 80,
  location: "B02-01",
  status: "Đạt chất lượng",
  qualityStatus: "Đạt chất lượng",
  inventoryStatus: "Khả dụng"
},
{
  id: "LOT005",
  sku: "MILK003",
  product: "Sữa đặc có đường",
  receivedDate: "2026-11-15",
  expiryDate: "2027-05-15",
  quantity: 120,
  location: "C01-01",
  status: "Đạt chất lượng",
  qualityStatus: "Đạt chất lượng",
  inventoryStatus: "Khả dụng"
},
{
  id: "LOT006",
  sku: "BUTTER001",
  product: "Bơ lạt",
  receivedDate: "2026-11-16",
  expiryDate: "2026-12-05",
  quantity: 50,
  location: "B02-02",
  status: "Cận hạn",
  qualityStatus: "Chờ kiểm tra",
  inventoryStatus: "Chờ kiểm tra"
}
];

// 6. THỐNG KÊ TỒN KHO MẪU
export const inventorySummary = {
  totalQuantity: 2580,
  availableQuantity: 2350,
  pendingInspection: 45,
  defectiveQuantity: 35,
  nearExpiry: 150,
};

// 7. THỐNG KÊ YÊU CẦU TRẢ HÀNG
// Các nhóm trạng thái được phân bổ đủ 80 yêu cầu.
export const returnSummary = {
  total: 80,
  pendingApproval: 15,
  approved: 40,
  rejected: 5,
  pendingInspection: 12,
  completed: 8,
};

// 8. THỐNG KÊ VẬN CHUYỂN MẪU
export const transportationSummary = {
  totalShipments: 35,
  waitingPickup: 8,
  inTransit: 12,
  delivered: 15,
};

// 9. HOẠT ĐỘNG GẦN ĐÂY
export const recentActivities = [
  {
    id: 1,
    title: "Yêu cầu RT0008 đã được phê duyệt",
    department: "RMS",
    time: "09:15 - 21/11/2026",
  },
  {
    id: 2,
    title: "Lô LOT003 được cảnh báo cận hạn",
    department: "WMS",
    time: "08:45 - 21/11/2026",
  },
  {
    id: 3,
    title: "Phiếu vận chuyển VC0025 đã hoàn thành",
    department: "TMS",
    time: "16:30 - 20/11/2026",
  },
  {
    id: 4,
    title: "Yêu cầu RT0007 đang chờ phê duyệt",
    department: "RMS",
    time: "15:20 - 20/11/2026",
  },
];

import { useSyncExternalStore } from "react";
import { productLots } from "./mockData";

// Dữ liệu tồn kho dùng chung giữa các trang
let lots = productLots.map((lot) => ({ ...lot }));
let transactions = [];
// Lưu lịch sử kiểm kê kho
let stocktakeRecords = [];
// Lưu kết quả kiểm kê kho
let stockCounts = [];
const listeners = new Set();

const notify = () => {
  listeners.forEach((listener) => listener());
};

const subscribe = (listener) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

// Lấy dữ liệu tồn kho
const getLots = () => lots;

// Lấy lịch sử giao dịch
const getTransactions = () => transactions;
// Lấy lịch sử kiểm kê
const getStocktakeRecords = () => stocktakeRecords;
// Lấy lịch sử kiểm kê
const getStockCounts = () => stockCounts;

// Hook theo dõi tồn kho
export const useInventoryLots = () => {
  return useSyncExternalStore(subscribe, getLots, getLots);
};

// Hook theo dõi lịch sử giao dịch
export const useInventoryTransactions = () => {
  return useSyncExternalStore(
    subscribe,
    getTransactions,
    getTransactions
  );
};
// Hook theo dõi lịch sử kiểm kê
export const useStocktakeRecords = () => {
  return useSyncExternalStore(
    subscribe,
    getStocktakeRecords,
    getStocktakeRecords
  );
};
// Hook theo dõi dữ liệu kiểm kê
export const useStockCounts = () => {
  return useSyncExternalStore(
    subscribe,
    getStockCounts,
    getStockCounts
  );
};

// Xác định lô có đủ điều kiện xuất kho hay không
const isEligibleLot = (lot) => {
  const quality =
    lot.qualityStatus || lot.status || "Chưa xác định";

  const today = new Date().toISOString().slice(0, 10);

  return (
    quality === "Đạt chất lượng" &&
    lot.expiryDate >= today &&
    lot.quantity > 0
  );
};

// Xác nhận xuất kho theo FIFO hoặc FEFO
export const confirmStockOut = ({
  sku,
  quantity,
  method,
}) => {
  const requestedQuantity = Number(quantity);

  if (!sku) {
    return {
      success: false,
      message: "Vui lòng chọn sản phẩm.",
    };
  }

  if (
    !Number.isInteger(requestedQuantity) ||
    requestedQuantity <= 0
  ) {
    return {
      success: false,
      message: "Số lượng xuất phải là số nguyên dương.",
    };
  }

  if (!["FIFO", "FEFO"].includes(method)) {
    return {
      success: false,
      message: "Phương pháp xuất kho không hợp lệ.",
    };
  }

  // Chỉ lấy các lô đủ điều kiện xuất của SKU được chọn
  const eligibleLots = lots
    .filter(
      (lot) => lot.sku === sku && isEligibleLot(lot)
    )
    .sort((a, b) => {
      if (method === "FEFO") {
        return (
          a.expiryDate.localeCompare(b.expiryDate) ||
          a.receivedDate.localeCompare(b.receivedDate)
        );
      }

      return a.receivedDate.localeCompare(b.receivedDate);
    });

  const totalAvailable = eligibleLots.reduce(
    (sum, lot) => sum + lot.quantity,
    0
  );

  if (requestedQuantity > totalAvailable) {
    return {
      success: false,
      message: `Số lượng yêu cầu vượt quá tồn kho đủ điều kiện. Hiện chỉ có ${totalAvailable} sản phẩm.`,
    };
  }

  // Phân bổ số lượng cần xuất theo thứ tự FIFO/FEFO
  let remaining = requestedQuantity;

  const allocations = eligibleLots
    .map((lot) => {
      if (remaining <= 0) return null;

      const exported = Math.min(lot.quantity, remaining);
      remaining -= exported;

      return {
        lotId: lot.id,
        sku: lot.sku,
        product: lot.product,
        quantity: exported,
        receivedDate: lot.receivedDate,
        expiryDate: lot.expiryDate,
        location: lot.location,
      };
    })
    .filter(Boolean);

  // Cập nhật tồn kho sau khi xác nhận
  lots = lots.map((lot) => {
    const allocation = allocations.find(
      (item) => item.lotId === lot.id
    );

    if (!allocation) return lot;

    return {
      ...lot,
      quantity: lot.quantity - allocation.quantity,
    };
  });

  // Ghi nhận lịch sử xuất kho
  const transaction = {
    id: `PX${Date.now()}`,
    type: "Xuất kho",
    sku,
    product: eligibleLots[0]?.product || "",
    method,
    quantity: requestedQuantity,
    date: new Date().toLocaleString("vi-VN"),
    allocations,
  };

  transactions = [transaction, ...transactions];

  // Thông báo cho các trang đang theo dõi dữ liệu
  notify();

  return {
    success: true,
    message: `Đã xác nhận xuất ${requestedQuantity} sản phẩm theo ${method}.`,
    transaction,
    allocations,
  };
};

// Ghi nhận kết quả kiểm kê của một lô hàng
export const recordStockCount = ({ lotId, countedQuantity }) => {
  const actualQuantity = Number(countedQuantity);

  if (!lotId) {
    return {
      success: false,
      message: "Vui lòng chọn lô hàng cần kiểm kê.",
    };
  }

  if (
    !Number.isInteger(actualQuantity) ||
    actualQuantity < 0
  ) {
    return {
      success: false,
      message: "Số lượng kiểm đếm phải là số nguyên không âm.",
    };
  }

  const lot = lots.find((item) => item.id === lotId);

  if (!lot) {
    return {
      success: false,
      message: "Không tìm thấy lô hàng.",
    };
  }

  // Không cho ghi nhận lại một lô đã kiểm kê
  const existingCount = stockCounts.find(
    (item) => item.lotId === lotId
  );

  if (existingCount) {
    return {
      success: false,
      message: "Lô hàng này đã được kiểm kê.",
    };
  }

  const systemQuantity = lot.quantity;
  const difference = actualQuantity - systemQuantity;

  let status = "Khớp";

  if (difference > 0) {
    status = "Thừa hàng";
  } else if (difference < 0) {
    status = "Thiếu hàng";
  }

  const countRecord = {
    id: `KK${Date.now()}`,
    lotId: lot.id,
    sku: lot.sku,
    product: lot.product,
    location: lot.location,
    systemQuantity,
    countedQuantity: actualQuantity,
    difference,
    status,
    date: new Date().toLocaleString("vi-VN"),
    reconciliationStatus:
      difference === 0 ? "Đã đối chiếu" : "Chờ xử lý",
  };

  stockCounts = [countRecord, ...stockCounts];

  notify();

  return {
    success: true,
    message:
      difference === 0
        ? "Kiểm kê thành công. Số lượng thực tế khớp với hệ thống."
        : `Kiểm kê thành công. Phát hiện ${status.toLowerCase()}.`,
    record: countRecord,
  };
};

// Xác nhận kết quả kiểm kê kho
export const confirmStocktake = ({ lotId, actualQuantity }) => {
  const countedQuantity = Number(actualQuantity);

  if (!lotId) {
    return {
      success: false,
      message: "Vui lòng chọn lô hàng cần kiểm kê.",
    };
  }

  if (
    !Number.isInteger(countedQuantity) ||
    countedQuantity < 0
  ) {
    return {
      success: false,
      message: "Số lượng kiểm đếm phải là số nguyên không âm.",
    };
  }

  const lot = lots.find((item) => item.id === lotId);

  if (!lot) {
    return {
      success: false,
      message: "Không tìm thấy lô hàng.",
    };
  }

  const previousQuantity = lot.quantity;
  const difference = countedQuantity - previousQuantity;

  const record = {
    id: `KK${Date.now()}`,
    lotId: lot.id,
    sku: lot.sku,
    product: lot.product,
    location: lot.location,
    systemQuantity: previousQuantity,
    actualQuantity: countedQuantity,
    difference,
    status:
      difference > 0
        ? "Thừa hàng"
        : difference < 0
          ? "Thiếu hàng"
          : "Khớp",
    date: new Date().toLocaleString("vi-VN"),
  };

  // Chỉ điều chỉnh tồn kho khi xác nhận kết quả kiểm kê
  lots = lots.map((item) =>
    item.id === lotId
      ? { ...item, quantity: countedQuantity }
      : item
  );

  stocktakeRecords = [record, ...stocktakeRecords];

  notify();

  return {
    success: true,
    message:
      difference === 0
        ? "Kiểm kê khớp với số liệu hệ thống."
        : `Đã ghi nhận chênh lệch ${difference > 0 ? "thừa" : "thiếu"} ${Math.abs(difference)} sản phẩm.`,
    record,
  };
};
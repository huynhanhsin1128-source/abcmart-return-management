
import { useRef } from "react";
import { QRCodeSVG } from "qrcode.react";

function ReturnQRCode({ returnId }) {
  const qrRef = useRef(null);

  const downloadQR = () => {
    const svg = qrRef.current?.querySelector("svg");

    if (!svg) {
      alert("Không tìm thấy mã QR để tải.");
      return;
    }

    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(svgBlob);
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const size = 600;

      canvas.width = size;
      canvas.height = size;

      const context = canvas.getContext("2d");

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, size, size);

      context.drawImage(image, 0, 0, size, size);

      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");

      link.href = pngUrl;
      link.download = `QR-${returnId || "return"}.png`;
      link.click();
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      alert("Không thể tạo ảnh QR. Vui lòng thử lại.");
    };

    image.src = url;
  };

  return (
    <div className="return-qr-test">
      <h3>Mã QR yêu cầu trả hàng</h3>

      <p>Mã yêu cầu: {returnId}</p>

      <div ref={qrRef}>
        <QRCodeSVG
          value={String(returnId || "TEST-QR-001")}
          size={200}
          level="H"
        />
      </div>

      <button
        type="button"
        onClick={downloadQR}
        style={{
          marginTop: "12px",
          padding: "10px 18px",
          border: "none",
          borderRadius: "6px",
          backgroundColor: "#2563eb",
          color: "#ffffff",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        Tải mã QR (PNG)
      </button>
    </div>
  );
}

export default ReturnQRCode;


import { useState } from "react";
import { LockKeyhole, User, Eye, EyeOff } from "lucide-react";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Tài khoản mô phỏng dành cho Admin
    if (username === "admin" && password === "123456") {
      setError("");
      onLogin();
    } else {
      setError("Tên đăng nhập hoặc mật khẩu không chính xác.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="login-decoration decoration-one" />
        <div className="login-decoration decoration-two" />

        <div className="login-container">
          <div className="login-brand">
            <div className="login-logo">ABC</div>
            <h1>ABC MART</h1>
            <p>REVERSE LOGISTICS MANAGEMENT SYSTEM</p>
          </div>

          <div className="login-card">
            <div className="login-card-heading">
              <div className="login-heading-icon">
                <LockKeyhole size={24} />
              </div>
              <h2>Đăng nhập hệ thống</h2>
              <p>Vui lòng đăng nhập tài khoản quản trị viên</p>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Tên đăng nhập</label>
              <div className="login-input-wrapper">
                <User size={19} />
                <input
                  type="text"
                  placeholder="Nhập tên đăng nhập"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <label>Mật khẩu</label>
              <div className="login-input-wrapper">
                <LockKeyhole size={19} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Nhập mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {error && <div className="login-error">{error}</div>}

              <button type="submit" className="login-submit">
                ĐĂNG NHẬP
              </button>
            </form>

            <div className="login-footer">
              ABC Mart © 2026
              <span>Hệ thống quản trị nội bộ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
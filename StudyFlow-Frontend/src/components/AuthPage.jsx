
import { useState } from "react";

function AuthPage({ onLogin, onRegister }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setNotice("");
    setIsSubmitting(true);

    try {
      if (mode === "register") {
        const result = await onRegister({
          name,
          email,
          password,
        });

        setMode("login");
        setPassword("");
        setName("");
        setNotice(
          result.message || "Registrasi berhasil. Silakan login."
        );
      } else {
        await onLogin({
          email,
          password,
        });
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setError("");
    setNotice("");
    setPassword("");
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-mark">S</div>
          <span>StudyFlow</span>
        </div>

        <div className="auth-heading">
          <p className="eyebrow">STUDENT TASK MANAGEMENT</p>

          <h1>
            {mode === "login"
              ? "Selamat datang kembali!"
              : "Buat akun StudyFlow"}
          </h1>

          <p>
            {mode === "login"
              ? "Masuk untuk melanjutkan pengelolaan tugas kuliahmu."
              : "Daftarkan akunmu dan mulai atur tugas perkuliahan."}
          </p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "selected" : ""}
            onClick={() => changeMode("login")}
          >
            Masuk
          </button>

          <button
            type="button"
            className={mode === "register" ? "selected" : ""}
            onClick={() => changeMode("register")}
          >
            Daftar
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="form-group">
              <label htmlFor="register-name">Nama lengkap</label>
              <input
                id="register-name"
                type="text"
                placeholder="Masukkan nama lengkap"
                value={name}
                onChange={(event) => setName(event.target.value)}
                minLength={2}
                maxLength={100}
                autoComplete="name"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              maxLength={254}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={mode === "register" ? 8 : undefined}
              maxLength={72}
              autoComplete={
                mode === "login"
                  ? "current-password"
                  : "new-password"
              }
              required
            />

            {mode === "register" && (
              <small className="auth-hint">
                Password minimal 8 karakter.
              </small>
            )}
          </div>

          {error && (
            <p className="api-error" role="alert">
              {error}
            </p>
          )}

          {notice && (
            <p className="auth-notice" role="status">
              {notice}
            </p>
          )}

          <button
            type="submit"
            className="primary-button auth-submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Memproses..."
              : mode === "login"
                ? "Masuk ke StudyFlow"
                : "Buat Akun"}
          </button>
        </form>

        <p className="auth-footer">
          {mode === "login"
            ? "Belum mempunyai akun?"
            : "Sudah mempunyai akun?"}

          <button
            type="button"
            onClick={() =>
              changeMode(mode === "login" ? "register" : "login")
            }
          >
            {mode === "login" ? "Daftar sekarang" : "Masuk di sini"}
          </button>
        </p>

        <div className="auth-bottom">
          StudyFlow · Muhammad Akbar Ivanka
          <br />
          103122400069
        </div>
      </section>
    </main>
  );
}

export default AuthPage;
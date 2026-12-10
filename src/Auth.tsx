import { useState } from "react";
import axios from "axios";
import api, { getRoleFromToken, setAuthToken } from "./api";

type AuthMode = "login" | "register";

interface ApiError {
  message?: string;
  errors?: string[];
}

interface AuthResponse {
  token?: string;
  accessToken?: string;
  access_token?: string;
  role?: string;
  user?: { role?: string };
}

export default function Auth() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const isRegistering = mode === "register";

  const handleModeChange = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (isRegistering && !role.trim()) {
      setError("როლის შეყვანა სავალდებულოა");
      return;
    }

    setIsSubmitting(true);

    try {
      if (isRegistering) {
        await api.post("/auth/register", {
          email: email.trim(),
          password,
          role: role.trim(),
        });
        setSuccess("რეგისტრაცია წარმატებით დასრულდა. ახლა შეგიძლიათ შეხვიდეთ.");
        setMode("login");
      } else {
        const response = await api.post<AuthResponse>("/auth/login", {
          email: email.trim(),
          password,
        });
        const token =
          response.data.token ??
          response.data.accessToken ??
          response.data.access_token;
        if (!token) {
          throw new Error("სერვერის პასუხში JWT ტოკენი ვერ მოიძებნა");
        }
        const role =
          response.data.role ??
          response.data.user?.role ??
          getRoleFromToken(token);
        if (!role?.trim()) {
          throw new Error("სერვერის პასუხში მომხმარებლის როლი ვერ მოიძებნა");
        }
        setAuthToken(token, role.trim());
        setSuccess("ავტორიზაცია წარმატებით დასრულდა.");
      }
    } catch (requestError: unknown) {
      console.error(requestError);
      if (axios.isAxiosError<ApiError>(requestError)) {
        const responseData = requestError.response?.data;
        if (responseData?.errors?.length) {
          setError(responseData.errors.join(", "));
        } else if (responseData?.message) {
          setError(responseData.message);
        } else {
          setError(
            isRegistering
              ? "რეგისტრაცია ვერ მოხერხდა"
              : "ავტორიზაცია ვერ მოხერხდა",
          );
        }
      } else if (requestError instanceof Error) {
        setError(requestError.message);
      } else {
        setError(
          isRegistering
            ? "რეგისტრაცია ვერ მოხერხდა"
            : "ავტორიზაცია ვერ მოხერხდა",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-container">
      <div className="auth-header">
        <h2 className="profile-title">
          {isRegistering ? "ანგარიშის შექმნა" : "მოგესალმებით"}
        </h2>
        <p className="profile-subtitle">
          {isRegistering
            ? "შეავსეთ ველები რეგისტრაციისთვის"
            : "შედით თქვენს ანგარიშში"}
        </p>
      </div>

      <div className="auth-tabs" role="tablist" aria-label="ავტორიზაცია">
        <button
          type="button"
          role="tab"
          aria-selected={!isRegistering}
          className={`auth-tab ${!isRegistering ? "active" : ""}`}
          onClick={() => handleModeChange("login")}
        >
          შესვლა
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isRegistering}
          className={`auth-tab ${isRegistering ? "active" : ""}`}
          onClick={() => handleModeChange("register")}
        >
          რეგისტრაცია
        </button>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="auth-email" className="form-label">
            ელფოსტა
          </label>
          <input
            id="auth-email"
            type="email"
            className="form-input"
            placeholder="მაგ: name@example.com"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="auth-password" className="form-label">
            პაროლი
          </label>
          <input
            id="auth-password"
            type="password"
            className="form-input"
            placeholder="შეიყვანეთ პაროლი"
            autoComplete={isRegistering ? "new-password" : "current-password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {isRegistering && (
          <div className="form-group">
            <label htmlFor="auth-role" className="form-label">
              როლი
            </label>
            <input
              id="auth-role"
              type="text"
              className="form-input"
              placeholder="შეიყვანეთ როლი"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              required
            />
          </div>
        )}

        <button
          type="submit"
          className="profile-save-btn"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "იგზავნება..."
            : isRegistering
              ? "რეგისტრაცია"
              : "შესვლა"}
        </button>
      </form>

      {error && (
        <p className="auth-message error" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="auth-message success" role="status">
          {success}
        </p>
      )}
    </section>
  );
}

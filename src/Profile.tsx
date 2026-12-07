import { useState, useEffect } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // http://localhost:3001
});

interface ApiUser {
  id?: number | string;
  firstName: string;
  lastName: string;
  age: number;
  position: string;
}

export default function Profile() {
  const [firstName, setFirstName] = useState(() => {
    return localStorage.getItem("profile_firstName") || "";
  });
  const [lastName, setLastName] = useState(() => {
    return localStorage.getItem("profile_lastName") || "";
  });
  const [isSaved, setIsSaved] = useState(false);

  const [users, setUsers] = useState<ApiUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newFirstName, setNewFirstName] = useState("");
  const [newLastName, setNewLastName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newPosition, setNewPosition] = useState("");
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [addUserError, setAddUserError] = useState<string | null>(null);

  useEffect(() => {
    api.get<ApiUser[]>("/users")
      .then((res) => {
        setUsers(res.data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        console.error(err);
        setError("მომხმარებლების ჩატვირთვა ვერ მოხერხდა");
        setIsLoading(false);
      });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("profile_firstName", firstName.trim());
    localStorage.setItem("profile_lastName", lastName.trim());
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddingUser(true);
    setAddUserError(null);

    api.post<ApiUser>("/users", {
      firstName: newFirstName.trim(),
      lastName: newLastName.trim(),
      age: Number(newAge),
      position: newPosition.trim(),
    })
      .then((res) => {
        const addedUser: ApiUser =
          res.data && res.data.firstName
            ? res.data
            : {
              firstName: newFirstName.trim(),
              lastName: newLastName.trim(),
              age: Number(newAge),
              position: newPosition.trim(),
            };
        setUsers((prev) => [...prev, addedUser]);
        setNewFirstName("");
        setNewLastName("");
        setNewAge("");
        setNewPosition("");
      })
      .catch((err: unknown) => {
        console.error(err);
        if (axios.isAxiosError(err)) {
          const data = err.response?.data as
            | { message?: string; errors?: string[] }
            | undefined;
          if (data?.errors && data.errors.length > 0) {
            setAddUserError(data.errors.join(", "));
            return;
          }
          if (data?.message) {
            setAddUserError(data.message);
            return;
          }
        }
        setAddUserError("მომხმარებლის დამატება ვერ მოხერხდა");
      })
      .finally(() => {
        setIsAddingUser(false);
      });
  };

  const hasSavedData = firstName.trim() !== "" || lastName.trim() !== "";

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2 className="profile-title">მომხმარებლის პროფილი</h2>
        <p className="profile-subtitle">
          შეიყვანეთ თქვენი სახელი და გვარი
        </p>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="firstName" className="form-label">
            სახელი
          </label>
          <input
            id="firstName"
            type="text"
            className="form-input"
            placeholder="მაგ: გიორგი"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName" className="form-label">
            გვარი
          </label>
          <input
            id="lastName"
            type="text"
            className="form-input"
            placeholder="მაგ: ბერიძე"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="profile-save-btn">
          შენახვა
        </button>
      </form>

      {isSaved && (
        <div className="profile-success-msg">
          ✓ მონაცემები წარმატებით შეინახა!
        </div>
      )}

      {hasSavedData && (
        <div className="profile-card-preview">
          <div className="profile-avatar-icon">👤</div>
          <div>
            <h3 className="profile-info-name">
              {firstName} {lastName}
            </h3>
            <p className="profile-info-status">ავტორიზებული მომხმარებელი</p>
          </div>
        </div>
      )}

      <div className="users-section">
        <h3 className="users-section-title">მომხმარებლების სია</h3>

        <form className="profile-form" onSubmit={handleAddUser}>
          <div className="form-group">
            <label htmlFor="newFirstName" className="form-label">
              სახელი
            </label>
            <input
              id="newFirstName"
              type="text"
              className="form-input"
              placeholder="მაგ: ნინო"
              value={newFirstName}
              onChange={(e) => setNewFirstName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="newLastName" className="form-label">
              გვარი
            </label>
            <input
              id="newLastName"
              type="text"
              className="form-input"
              placeholder="მაგ: კაპანაძე"
              value={newLastName}
              onChange={(e) => setNewLastName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="newAge" className="form-label">
              ასაკი
            </label>
            <input
              id="newAge"
              type="number"
              className="form-input"
              placeholder="მაგ: 25"
              value={newAge}
              onChange={(e) => setNewAge(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="newPosition" className="form-label">
              პოზიცია
            </label>
            <input
              id="newPosition"
              type="text"
              className="form-input"
              placeholder="მაგ: დეველოპერი"
              value={newPosition}
              onChange={(e) => setNewPosition(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="profile-save-btn"
            disabled={isAddingUser}
          >
            {isAddingUser ? "ემატება..." : "მომხმარებლის დამატება"}
          </button>
        </form>

        {addUserError && (
          <p className="users-status-text error">{addUserError}</p>
        )}

        {isLoading && <p className="users-status-text">იტვირთება...</p>}
        {error && <p className="users-status-text error">{error}</p>}

        {!isLoading && !error && (
          <div className="users-list">
            {users.map((user, index) => (
              <div key={user.id ?? index} className="user-item-card">
                <div className="user-avatar-mini">
                  {user.firstName?.charAt(0) ?? ""}
                </div>
                <div className="user-item-details">
                  <h4 className="user-name">
                    {user.firstName} {user.lastName}
                  </h4>
                  <p className="user-username">
                    {user.position} · {user.age} წლის
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

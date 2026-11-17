import { useState, useEffect } from "react";

interface ApiUser {
  id: number;
  name: string;
  username: string;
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

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }
        return res.json();
      })
      .then((data: ApiUser[]) => {
        setUsers(data);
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

        {isLoading && <p className="users-status-text">იტვირთება...</p>}
        {error && <p className="users-status-text error">{error}</p>}

        {!isLoading && !error && (
          <div className="users-list">
            {users.map((user) => (
              <div key={user.id} className="user-item-card">
                <div className="user-avatar-mini">
                  {user.name.charAt(0)}
                </div>
                <div className="user-item-details">
                  <h4 className="user-name">{user.name}</h4>
                  <p className="user-username">@{user.username}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

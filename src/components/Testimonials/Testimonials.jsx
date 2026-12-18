import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import cardimg from "../../assets/cardimg.jpg";

const Testimonet = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    const getUsers = async () => {
      try {
        const response = await axios.get(
          "https://students-learning-api.onrender.com/api/auth",
          {
            signal: controller.signal,
          }
        );

        const data = response.data;

        const usersData = Array.isArray(data)
          ? data
          : Array.isArray(data.users)
          ? data.users
          : Array.isArray(data.data)
          ? data.data
          : [];

        setUsers(usersData);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error("Error fetching users:", err);
          setError("Unable to load users. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getUsers();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div>
      <section className="testimonials">
        <h4>TESTIMONIES</h4>
        <h2>Feedback From Our Students</h2>

        {loading && <p>Loading users...</p>}

        {error && <p role="alert">{error}</p>}

        {!loading && !error && users.length === 0 && (
          <p>No users found.</p>
        )}

        <div className="Testimonial-container">
          {!loading &&
            !error &&
            users.map((user) => {
              const userId = user._id || user.id;

              return (
                <div className="card" key={userId}>
                  <img
                    src={cardimg}
                    alt={`${user.firstName || "User"} profile`}
                  />

                  <h3>
                    {user.firstName || ""} {user.lastName || ""}
                  </h3>

                  <p>Email: {user.email || "Not provided"}</p>

                  <p>
                    Address: {user.address || "Not provided"}
                  </p>

                  <button
                    type="button"
                    className="details-btn"
                    onClick={() => {
                      if (userId) {
                        navigate(`/users/${userId}`);
                      }
                    }}
                    disabled={!userId}
                  >
                    View Details
                  </button>
                </div>
              );
            })}
        </div>
      </section>
    </div>
  );
};

export default Testimonet;

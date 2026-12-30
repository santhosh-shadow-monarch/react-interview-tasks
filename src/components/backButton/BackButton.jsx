import { useNavigate } from "react-router-dom";
import "./backButton.scss";

const BackButton = () => {
  const navigate = useNavigate();
  return (
    <>
      <div style={{ marginTop: "5px", marginLeft: "5px" }}>
        <div className="homeButton">
          <button
            type="button"
            className="homeButton"
            onClick={() => navigate("/")}
          >
            Go to Home
          </button>
        </div>
      </div>
    </>
  );
};

export default BackButton;

import { useNavigate } from "react-router-dom";

function DocUpload() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>HomePage</h1>

            <button onClick={() => navigate("/")}>Go to Login</button>
            <button onClick={() => navigate("/HomePage")}>Go to Home</button>
            <button onClick={() => navigate("/ClientPage")}>Go to Client</button>
        </div>
    );
}

export default DocUpload;
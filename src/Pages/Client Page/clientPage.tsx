import { useNavigate } from "react-router-dom";

function ClientPage() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Client Page</h1>

            <button onClick={() => navigate("/")}>Go to Login</button>
            <button onClick={() => navigate("/HomePage")}>Go to Home</button>
            <button onClick={() => navigate("/ClientPage")}>Go to Client</button>
        </div>
    );
}

export default ClientPage;
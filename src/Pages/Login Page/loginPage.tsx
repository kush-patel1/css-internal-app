import { useNavigate } from "react-router-dom";
import "./loginPage.css";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="ccs-root">
      <div className="ccs-bg">
        <div className="ccs-blob ccs-blob-1" />
        <div className="ccs-blob ccs-blob-2" />
        <div className="ccs-blob ccs-blob-3" />
        <div className="ccs-bg-waves" />
        <div className="ccs-bg-grid" />
      </div>

      <div className="ccs-shell">
        <header className="ccs-header">
          <div className="ccsBrand">
            <div className="ccsMark">
                <img 
                src={require("../../Assets/logo.png")} 
                alt="Custom Credit Solutions Logo"
                className="ccsLogo"
                />
            </div>
            <span className="ccs-brand-text">Custom Credit Solutions</span>
            </div>


        </header>

        <main className="ccs-main">
          <section className="ccs-left">
            <div className="ccs-left-inner">
              <div className="ccs-badge">Secure Internal Access</div>

              <h1 className="ccs-title">
                Custom Credit Solutions
                <br />
                Internal Platform
              </h1>

              <p className="ccs-subtitle">
                Sign in to access client profiles, document workflows, and the internal assistant.
              </p>

            </div>
          </section>

          <section className="ccs-right">
            <div className="ccs-card">
              <div className="ccs-card-glow" />

              <div className="ccs-card-head">
                <div className="ccs-card-kicker">WELCOME BACK</div>
                <div className="ccs-card-sub">Log in to continue</div>
              </div>

              <form
                className="ccs-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate("/HomePage");
                }}
              >
                <div className="ccs-field">
                  <label className="ccs-label">Email</label>
                  <input className="ccs-input" type="email" placeholder="name@customcreditsolutions.net" />
                </div>

                <div className="ccs-field">
                  <label className="ccs-label">Password</label>
                  <input className="ccs-input" type="password" placeholder="••••••••" />
                </div>

                <button className="ccs-submit" type="submit">
                  Sign In <span className="ccs-arrow">→</span>
                </button>


                <div className="ccs-mini-nav">
                  <button type="button" onClick={() => navigate("/")}>
                    Login
                  </button>
                  <button type="button" onClick={() => navigate("/HomePage")}>
                    Home
                  </button>
                  <button type="button" onClick={() => navigate("/ClientPage")}>
                    Client
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default LoginPage;

import { useState } from "react";
import "./LoginForm.css";

function LoginForm() {

  const [isSignup, setIsSignup] = useState(false);

  // login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginEmailError, setLoginEmailError] = useState("");
  const [loginPasswordError, setLoginPasswordError] = useState("");
  const [loginGeneralError, setLoginGeneralError] = useState("");

  // signup
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [nameError, setNameError] = useState("");
  const [signupEmailError, setSignupEmailError] = useState("");
  const [signupPasswordError, setSignupPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [registeredUser, setRegisteredUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [currentUser, setCurrentUser] = useState("");

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function handleLoginSubmit(e) {
    e.preventDefault();

    setLoginEmailError("");
    setLoginPasswordError("");
    setLoginGeneralError("");

    let hasError = false;

    if (loginEmail == "") {
      setLoginEmailError("Email is required");
      hasError = true;
    } else if (!isValidEmail(loginEmail)) {
      setLoginEmailError("Enter a valid email");
      hasError = true;
    }

    if (loginPassword == "") {
      setLoginPasswordError("Password is required");
      hasError = true;
    } else if (loginPassword.length < 6) {
      setLoginPasswordError("Password must be at least 6 characters");
      hasError = true;
    }

    if (!hasError) {
      if (registeredUser == null) {
        setLoginGeneralError("No account found. Please sign up first.");
        return;
      }

      if (loginEmail != registeredUser.email || loginPassword != registeredUser.password) {
        setLoginGeneralError("Wrong email or password!");
        return;
      }

      setCurrentUser(registeredUser.name);
      setIsLoggedIn(true);
    }
  }

  function handleSignupSubmit(e) {
    e.preventDefault();

    setNameError("");
    setSignupEmailError("");
    setSignupPasswordError("");
    setConfirmPasswordError("");

    let hasError = false;

    if (name == "") {
      setNameError("Name is required");
      hasError = true;
    }

    if (signupEmail == "") {
      setSignupEmailError("Email is required");
      hasError = true;
    } else if (!isValidEmail(signupEmail)) {
      setSignupEmailError("Enter a valid email");
      hasError = true;
    }

    if (signupPassword == "") {
      setSignupPasswordError("Password is required");
      hasError = true;
    } else if (signupPassword.length < 6) {
      setSignupPasswordError("Password must be at least 6 characters");
      hasError = true;
    }

    if (confirmPassword == "") {
      setConfirmPasswordError("Please confirm your password");
      hasError = true;
    } else if (confirmPassword != signupPassword) {
      setConfirmPasswordError("Passwords do not match");
      hasError = true;
    }

    if (!hasError) {
      setRegisteredUser({ name: name, email: signupEmail, password: signupPassword });
      setCurrentUser(name);
      setIsSignedUp(true);
    }
  }

  function handleLogout() {
    setLoginEmail("");
    setLoginPassword("");
    setIsLoggedIn(false);
    setIsSignedUp(false);
    setCurrentUser("");
    setIsSignup(false);
  }

  if (isLoggedIn) {
    return (
      <div className="form-container">
        <div className="success-box">
          <h2>Login Successful!</h2>
          <p>Welcome, <b>{currentUser}</b>!</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    );
  }

  if (isSignedUp) {
    return (
      <div className="form-container">
        <div className="success-box">
          <h2>Account Created!</h2>
          <p>Welcome, <b>{currentUser}</b>! You can now login.</p>
          <button onClick={handleLogout}>Go to Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">

      {!isSignup && (
        <div>
          <h2>Login</h2>

          <form onSubmit={handleLoginSubmit}>

            <label>Email:</label>
            <input
              type="text"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="Enter email"
            />
            {loginEmailError && <p className="error">{loginEmailError}</p>}

            <label>Password:</label>
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Enter password"
            />
            {loginPasswordError && <p className="error">{loginPasswordError}</p>}

            {loginGeneralError && <p className="error">{loginGeneralError}</p>}

            <button type="submit">Login</button>

          </form>

          <p>Don't have an account? <span onClick={() => setIsSignup(true)}>Sign Up</span></p>
        </div>
      )}

      {isSignup && (
        <div>
          <h2>Sign Up</h2>

          <form onSubmit={handleSignupSubmit}>

            <label>Full Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
            {nameError && <p className="error">{nameError}</p>}

            <label>Email:</label>
            <input
              type="text"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              placeholder="Enter email"
            />
            {signupEmailError && <p className="error">{signupEmailError}</p>}

            <label>Password:</label>
            <input
              type="password"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              placeholder="Enter password"
            />
            {signupPasswordError && <p className="error">{signupPasswordError}</p>}

            <label>Confirm Password:</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
            />
            {confirmPasswordError && <p className="error">{confirmPasswordError}</p>}

            <button type="submit">Sign Up</button>

          </form>

          <p>Already have an account? <span onClick={() => setIsSignup(false)}>Login</span></p>
        </div>
      )}

    </div>
  );
}

export default LoginForm;

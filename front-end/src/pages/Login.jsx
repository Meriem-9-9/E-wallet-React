import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";
import { finduserbymail } from "../database/database";

export default function Login(props) {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const login = () => {
    const user = finduserbymail(email,password);
    setTimeout(()=>{
      if(user){
      props.setIsLoggedIn(true);
      props.setUser(user);

      sessionStorage.setItem("currentUser", JSON.stringify(user));
    }
    else{
      alert("bad credentials");
    }

    },2000);

  }

  return (
    
    <>
      <Header />

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Connexion</h1>
            <p>
              Accédez à votre E-Wallet en toute sécurité et gérez vos
              transactions en toute confiance.
            </p>
            <div id="error"></div>
            <form className="login-form">
              <div className="input-group">
                <input
                  id="mail"
                  type="email"
                  placeholder="Adresse e-mail"
                  onChange={(e)=>setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <input
                  id="password"
                  type="password"
                  placeholder="Mot de passe"
                  onChange={(e)=>setPassword(e.target.value)}
                  required
                />
                <span id="display" className="toggle-password">
                  👁
                </span>
              </div>
              <p id="result"></p>
              <button id="submitbtn" type="button" className="btn btn-primary" onClick={login}>
                Se connecter
              </button>
            </form>
            <p style={{marginTop: "15px", fontSize: "0.9rem"}}>
              Vous n'avez pas encore de compte ?
              <a href="#" style={{color:"#3b66f6", fontWeight:"600"}}>
                S'inscrire
              </a>
            </p>
          </div>

          <div className="hero-image">
            <img
              src="../src/assets/e-Wallet6.gif"
              alt="Illustration de connexion"
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

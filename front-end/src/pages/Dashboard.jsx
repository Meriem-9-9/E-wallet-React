import Recharge from "../components/dashboard/Recharge";
import Transfert from "../components/dashboard/Transfert";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";

export default function Dashboard({user,setUser}) {
  const [transferer,setTransferer]=useState(false);
  const [recharger,setRecharger]=useState(false);

  console.log("entrer",user);
  return (
    <>
      <Header />
      {alert("entrer")}
      <main className="dashboard-main">
        <div className="dashboard-container">
          <aside className="dashboard-sidebar">
            <nav className="sidebar-nav">
              <ul>
                <li className="active">
                  <a href="#overview">
                    <i className="fas fa-home"></i>
                    <span>Vue d'ensemble</span>
                  </a>
                </li>
                <li>
                  <a href="#transactions">
                    <i className="fas fa-exchange-alt"></i>
                    <span>Transactions</span>
                  </a>
                </li>
                <li>
                  <a href="#cards">
                    <i className="fas fa-credit-card"></i>
                    <span>Mes cartes</span>
                  </a>
                </li>
                <li>
                  <a href="#transfers">
                    <i className="fas fa-paper-plane"></i>
                    <span>Transferts</span>
                  </a>
                </li>
                <li className="separator"></li>
                <li>
                  <a href="#support">
                    <i className="fas fa-headset"></i>
                    <span>Aide & Support</span>
                  </a>
                </li>
              </ul>
            </nav>
          </aside>

          <div className="dashboard-content">
            <section id="overview" className="dashboard-section active">
              <div className="section-header">
                <h2>
                  Bonjour, <span id="greetingName">{user.name}</span> !
                </h2>
                <p className="date-display" id="currentDate"></p>
              </div>

              <div className="summary-cards">
                <div className="summary-card">
                  <div className="card-icon blue">
                    <i className="fas fa-wallet"></i>
                  </div>
                  <div className="card-details">
                    <span className="card-label">Solde disponible</span>
                    <span className="card-value" id="availableBalance">
                      {user.wallet.balance}{user.wallet.currency}
                    </span>
                  </div>
                </div>

                <div className="summary-card">
                  <div className="card-icon green">
                    <i className="fas fa-arrow-up"></i>
                  </div>
                  <div className="card-details">
                    <span className="card-label">Revenus</span>
                    <span className="card-value" id="monthlyIncome">
                      {user.wallet.transactions
                          .filter(t => t.type === "credit")
                          .reduce((total, t) => total + t.amount, 0)}
                    </span>
                  </div>
                </div>

                <div className="summary-card">
                  <div className="card-icon red">
                    <i className="fas fa-arrow-down"></i>
                  </div>
                  <div className="card-details">
                    <span className="card-label">Dépenses</span>
                    <span className="card-value" id="monthlyExpenses">
                      {user.wallet.transactions
                        .filter(t => t.type === "debit")
                        .reduce((total, t) => total + t.amount, 0)}
                    </span>
                  </div>
                </div>

                <div className="summary-card">
                  <div className="card-icon purple">
                    <i className="fas fa-credit-card"></i>
                  </div>
                  <div className="card-details">
                    <span className="card-label">Cartes actives</span>
                    <span className="card-value" id="activeCards">
                      {user.wallet.cards.length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="quick-actions">
                <h3>Actions rapides</h3>
                <div className="action-buttons">
                  <button className="action-btn" id="quickTransfer" type="button" onClick={()=>setTransferer(true)}>
                    <i className="fas fa-paper-plane"></i>
                    <span>Transférer</span>
                  </button>
                  <button className="action-btn" id="quickTopup" type="button">
                    <i className="fas fa-plus-circle"></i>
                    <span>Recharger</span>
                  </button>
                  <button className="action-btn" id="quickRequest" type="button">
                    <i className="fas fa-hand-holding-usd"></i>
                    <span>Demander</span>
                  </button>
                </div>
              </div>

              <div className="recent-transactions">
                <div className="section-header">
                  <h3>Transactions récentes</h3>
                </div>
                <div
                  className="transactions-list"
                  id="recentTransactionsList"
                >
                  <div>
      {user.wallet.transactions.map((transaction, index) => (
        <div className="transaction-item" key={index}>
          <div>{transaction.date}</div>
          <div>{transaction.amount} MAD</div>
          <div>{transaction.type}</div>
          <div>{transaction.etat}</div>
        </div>
      ))}
    </div>
                </div>
              </div>
            </section>

            <section id="cards" className="dashboard-section">
              <div className="section-header">
                <h2>Mes cartes</h2>
                <button className="btn btn-secondary" id="addCardBtn" type="button">
                  <i className="fas fa-plus"></i> Ajouter une carte
                </button>
              </div>

              <div className="cards-grid" id="cardsGrid">
                <div className="card-item">
                  <div className="card-preview visa">
                    <div className="card-chip"></div>
                    <div className="card-number">?</div>
                    <div className="card-holder">?</div>
                    <div className="card-expiry">?</div>
                    <div className="card-type">?</div>
                  </div>
                  <div className="card-actions">
                    <button
                      className="card-action"
                      title="Définir par défaut"
                      type="button"
                    >
                      <i className="fas fa-star"></i>
                    </button>
                    <button
                      className="card-action"
                      title="Geler la carte"
                      type="button"
                    >
                      <i className="fas fa-snowflake"></i>
                    </button>
                    <button className="card-action" title="Supprimer" type="button">
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* <!-- Popup transfert --> */}
      <Transfert show={transferer} close={()=>setTransferer(false)} user={user} setUser={setUser}/>

      {/* <!-- Popup recharge --> */}
      <Recharge show={recharger} close={()=>setRecharger(false)} user={user} setUser={setUser}/>

      <Footer />
    </>
  );
}

import { useState } from "react";
import { finduserbyaccount } from "../../database/database";

export default function Transfert({show,close,user,setUser}) {

  const [beneficiaire,setBeneficiaire]=useState("");
  const [card,setCard]=useState("");
  const [amount,setAmount]=useState(0);
  const [instant, setInstant] = useState(false);

  const finalAmount = instant ? Number(amount) + 13.4 : Number(amount);

  function checkUser(numcompte) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const beneficiary = finduserbyaccount(numcompte);
      if (beneficiary)
        resolve(beneficiary);
      else
        reject("Beneficiary not found");
    }, 2000);
  })
}


function checkSolde(expediteur, amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (expediteur.wallet.balance > amount)
        resolve("Sufficient balance");
      else
        reject("Insufficient balance");
    }, 2000);
  })
}


function updateSolde(expediteur, destinataire, amount) {
  return new Promise((resolve) => {
    setTimeout(() => {

      const updatedUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        password: user.password,
        account: user.account,

        wallet: {
          balance: expediteur.wallet.balance - amount,
          currency: user.wallet.currency,

          cards: user.wallet.cards,
          beneficiaries: user.wallet.beneficiaries,

          transactions: user.wallet.transactions
        }
      };

      setUser(updatedUser);

      resolve("update balance done");

    }, 2000);
  });
}


function addtransactions(expediteur, destinataire, amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let etat = "success";

      if (!destinataire || amount <= 0) {
        etat = "echec";
      }
      const credit = {
        id: Date.now(),
        type: "credit",
        amount: amount,
        date: new Date().toISOString().slice(0, 10),
        from: expediteur.name,
        etat: etat
      }

      const debit = {
        id: Date.now(),
        type: "debit",
        amount: amount,
        date: new Date().toISOString().slice(0, 10),
        to: destinataire.name,
        etat: etat
      }
      const newTransactions = expediteur.wallet.transactions.concat(debit);

      const newWallet = {
        balance: expediteur.wallet.balance,
        currency: expediteur.wallet.currency,
        cards: expediteur.wallet.cards,
        beneficiaries: expediteur.wallet.beneficiaries,
        transactions: newTransactions
      };

      const updatedUser = {
        id: expediteur.id,
        name: expediteur.name,
        email: expediteur.email,
        password: expediteur.password,
        account: expediteur.account,
        wallet: newWallet
      };

      setUser(updatedUser);
      resolve("transaction added successfully");
    }, 3000)
  })

}

  async function transfer(expediteur, numcompte, finalAmount) {
  try{
    const dest = await checkUser(numcompte);
    const message = await checkSolde(expediteur,finalAmount);
    const messagesolde = await updateSolde(expediteur,dest,finalAmount);
    const messagetrans = await addtransactions(expediteur,dest,finalAmount);
  }catch(error){
    console.error(error);
  }
}


async function handleTransfer(e) {
  e.preventDefault();

  try {
    await transfer(user, beneficiaire, Number(amount));
  } catch (err) {
    console.error(err);
  }
}
  return (
    <>
      <div className="popup-overlay" style={{display : show ? "flex" : "none" }} id="transferPopup">
        <div className="popup-content">
          <div className="popup-header">
            <h2>Effectuer un transfert</h2>
            <button className="btn-close" id="closeTransferBtn" type="button">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="popup-body">
            <form onSubmit={handleTransfer} id="transferForm" className="transfer-form">
              <div className="form-group">
                <label htmlFor="beneficiary">
                  <i className="fas fa-user"></i> Bénéficiaire
                </label>
                <select id="beneficiary" name="beneficiary" required defaultValue="" value={beneficiaire} onChange={(e)=>setBeneficiaire(e.target.value)}>
                  
                  <option value="" disabled>
                    Choisir un bénéficiaire
                  </option>

                  {user.wallet.beneficiaries.map((benef) => (
                    <option key={benef.id} value={benef.account}>
                      {benef.name} - {benef.account}
                    </option>
                  ))}

                </select>
              </div>

              <div className="form-group">
                <label htmlFor="sourceCard">
                  <i className="fas fa-credit-card"></i> Depuis ma carte
                </label>
                <select  id="sourceCard" name="sourceCard" required>
                  <option value="" disabled selected>
                    Sélectionner une carte
                  </option>

                  {user.wallet.cards.map((card) => (
                    <option key={card.numcards} value={card.numcards}>
                      {card.type} *** {card.numcards}
                    </option>
                  ))}

                </select>
              </div>

              <div className="form-group">
                <label htmlFor="amount">
                  <i></i> Montant
                </label>
                <div className="amount-input">
                  <input
                    value={amount}
                    onChange={(e)=>setAmount(e.target.value)}
                    type="number"
                    id="amount"
                    name="amount"
                    min="1"
                    step="0.01"
                    placeholder="0.00"
                    required
                  />
                  <span className="currency">MAD</span>
                </div>
              </div>

              <div className="form-options">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="saveBeneficiary"
                    name="saveBeneficiary"
                  />
                  <label htmlFor="saveBeneficiary">
                    Enregistrer ce bénéficiaire
                  </label>
                </div>

                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="instantTransfer"
                    name="instantTransfer"
                    onChange={(e) => setInstant(e.target.checked)}
                  />
                  <label htmlFor="instantTransfer">
                    Transfert instantané{" "}
                    <span className="fee-badge" >+13.4 MAD</span>
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  id="cancelTransferBtn"
                  onClick={close}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  id="submitTransferBtn"
                >
                  <i className="fas fa-paper-plane"></i> Transférer
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

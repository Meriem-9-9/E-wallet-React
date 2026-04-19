export default function Recharge({show,close,user,setUser}) {
  return (
    <>
      <div className={`recharge-overlay ${show ? "active" : ""}`} id="rechargePopup">
        <div className="recharge-content">
          <div className="recharge-header">
            <h2>Recharger le compte</h2>
            <button className="btn-close" id="closeRechargeBtn" type="button">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="recharge-body">
            <form id="rechargeForm">
              <div className="form-group">
                <label htmlFor="rechargeCard">Carte</label>
                <select id="rechargeCard" name="rechargeCard" required>
                  <option value="" disabled selected>
                    Sélectionner une carte
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="rechargeAmount">Montant</label>
                <input
                  type="number"
                  id="rechargeAmount"
                  name="rechargeAmount"
                  min="1"
                  placeholder="0.00"
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  id="cancelRechargeBtn"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  id="submitRechargeBtn"
                >
                  Recharger
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

import "./ConfirmDialog.css";

export default function ConfirmDialog({
                                          message,
                                          onConfirm,
                                          onCancel
                                      }){

    return(

        <div className="dialog-overlay">

            <div className="dialog">

                <h3>{message}</h3>

                <div className="dialog-buttons">

                    <button onClick={onConfirm}>
                        Oui
                    </button>

                    <button onClick={onCancel}>
                        Non
                    </button>

                </div>

            </div>

        </div>

    );

}
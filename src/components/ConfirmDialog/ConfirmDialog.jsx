import "./ConfirmDialog.css";

export default function ConfirmDialog({
                                          isOpen,
                                          title,
                                          message,
                                          onConfirm,
                                          onCancel,
                                      }) {
    if (!isOpen) return null;

    return (
        <div className="dialog-overlay">
            <div className="dialog">

                <h2>{title}</h2>

                <p>{message}</p>

                <div className="dialog-buttons">
                    <button
                        className="cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        className="confirm-btn"
                        onClick={onConfirm}
                    >
                        Confirm
                    </button>
                </div>

            </div>
        </div>
    );
}
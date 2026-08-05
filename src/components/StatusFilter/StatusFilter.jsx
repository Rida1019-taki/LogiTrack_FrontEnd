import "./StatusFilter.css";

export default function StatusFilter({
                                         value,
                                         onChange,
                                         onFilter
                                     }) {

    return (

        <div className="status-filter">

            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="">Tous les statuts</option>
                <option value="EN_ATTENTE">EN_ATTENTE</option>
                <option value="EXPEDIEE">EXPEDIEE</option>
                <option value="LIVREE">LIVREE</option>
            </select>

            <button onClick={onFilter}>
                Filtrer
            </button>

        </div>

    );

}
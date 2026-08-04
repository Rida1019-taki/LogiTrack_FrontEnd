import "./StatusFilter.css";

export default function StatusFilter({

                                         value,
                                         onChange

                                     }){

    return(

        <select
            className="status-filter"
            value={value}
            onChange={onChange}
        >

            <option value="">
                All Status
            </option>

            <option value="EN_ATTENTE">
                En attente
            </option>

            <option value="EXPEDIEE">
                Expédiée
            </option>

            <option value="LIVREE">
                Livrée
            </option>

        </select>

    )

}
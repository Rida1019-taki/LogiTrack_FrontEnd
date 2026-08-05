import "./Pagination.css";

export default function Pagination({

                                       page,

                                       totalPages,

                                       onPageChange

                                   }){

    return(

        <div className="pagination">

            <button
                disabled={page===0}
                onClick={()=>onPageChange(page-1)}
            >
                Précédent
            </button>

            <span>

                {page+1} / {totalPages}

            </span>

            <button
                disabled={page+1===totalPages}
                onClick={()=>onPageChange(page+1)}
            >
                Suivant
            </button>

        </div>

    );

}
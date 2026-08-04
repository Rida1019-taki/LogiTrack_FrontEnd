import "./Pagination.css";

export default function Pagination({
                                       currentPage,
                                       totalPages,
                                       onPageChange
                                   }) {

    const pages = [];

    for(let i = 1; i <= totalPages; i++){
        pages.push(i);
    }

    return (

        <div className="pagination">

            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                Previous
            </button>

            {
                pages.map(page => (

                    <button
                        key={page}
                        className={page === currentPage ? "active" : ""}
                        onClick={() => onPageChange(page)}
                    >
                        {page}
                    </button>

                ))
            }

            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Next
            </button>

        </div>

    );

}
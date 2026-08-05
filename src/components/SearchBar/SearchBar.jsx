import "./SearchBar.css";

export default function SearchBar({

                                      value,

                                      onChange,

                                      onSearch,

                                      placeholder="Rechercher..."

                                  }){

    return(

        <div className="search-bar">

            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e)=>onChange(e.target.value)}
            />

            <button onClick={onSearch}>

                Rechercher

            </button>

        </div>

    );

}
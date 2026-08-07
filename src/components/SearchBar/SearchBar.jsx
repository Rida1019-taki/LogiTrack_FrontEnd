import "./SearchBar.css";

export default function SearchBar({

    value,

    onChange,

    onSearch,

    placeholder = "Rechercher..."

}) {

    const handleKeyDown = (e) => {

        if (e.key === "Enter") {

            onSearch();

        }

    };

    return (

        <div className="search-bar">

            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
            />

            <button onClick={onSearch}>

                Rechercher

            </button>

        </div>

    );

}
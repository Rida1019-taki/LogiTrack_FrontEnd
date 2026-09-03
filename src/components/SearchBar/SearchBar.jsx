import "./SearchBar.css";
import { Search } from "lucide-react";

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

            <Search className="search-bar-icon" size={17} />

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

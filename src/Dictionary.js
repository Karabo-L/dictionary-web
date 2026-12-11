import {useState} from "react";
import axios from "axios";
import "./Dictionary.css"

export default function Dictionary() {

     let [keyword, setsKeyword] = useState("");
       

     function handleResponse(response)
     {
        console.log(response.data[0]);
     }

    function search(event){
        event.preventDefault();
        alert(`Searching for ${keyword}`);

        let apiUrl = `https://dictionaryapi.dev/${keyword}`;
        axios.get(apiUrl).then(handleResponse);
    }



    function handleKeywordChange(event){
        console.log(event.target.value);
        setsKeyword(event.target.value);
    }

  return (
    <div className="Dictionary">
        <form onSubmit={search}>
            <input type="search" onChange={handleKeywordChange}/>

        </form>
    </div>
  );
}

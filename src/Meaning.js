//import React from "react";
import Synonyms from "./Synonyms";

export default function Meaning(props)
{
    console.log(props.meaning);
    console.log(props.meaning.synonyms);
    
    return (
        <div className="Meaning"> 
            
            <h3 className="Meaning-part">{props.meaning.partOfSpeech}</h3>
            <ol className="Meaning-list">
            {props.meaning.definitions.map(function (definition, index)
            {
                return(
                    <li key={index}>

                       <strong>Definition: </strong> {definition.definition}
                       <br />
                       <strong>Example: </strong>
                       <em>{definition.example}</em>
                       <br />  
                    </li>
                );
            })}
            </ol>
            <p><Synonyms synonyms = {props.meaning.synonyms} /></p>
              
        </div>
    );
}
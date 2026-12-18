//import React from "react";
import Synonyms from "./Synonyms";

export default function Meaning(props)
{
    console.log(props.meaning);
    console.log(props.meaning.synonyms);
    
    return (
        <div className="Meaning"> 
            <p><Synonyms synonyms = {props.meaning.synonyms} /></p>
            <h3>{props.meaning.partOfSpeech}</h3>
             
            {props.meaning.definitions.map(function (definition, index)
            {
                return(
                    <div key={index}>
                        <div>
                            <strong>Definition: </strong> {definition.definition}
                            <br />
                            <strong>Example: </strong>
                            <em>{definition.example}</em>
                            <br />
                           

                        </div>
                    </div>
                );
            })}
              
        </div>
    );
}
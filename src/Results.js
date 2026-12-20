//import React from "react";
import Meaning from "./Meaning"
import Phonetic from "./Phonetic";
import Photos from "./Photos";

export default function Results(props)
{
  
    if(props.results)
    {  
        return(
            <div className="Results">
                <section className="Results-word-card">
                    <h2 className="Results-word">{props.results.word}</h2>
                    
                    {props.results.phonetics.map(function(phonetic, index){
                        return(
                            <div key={index}>
                                <Phonetic phonetic={phonetic} />
                            </div>
                        )
                    })}
                </section>

                {props.results.meanings.map(function(meaning, index){
                    return (
                        <div key={index}>
                            <Meaning meaning={meaning} />
                        </div>
                    );
                })}
                <p className="Photos-note">NB: Could not get and api key for image search</p>
                <Photos photos={props.photos} />
            </div>
        );
    }else{
        return null;
    }
}

export default function Synonyms(props){
    if(props.synonyms){
        return(
           <div>
                <h4 className="Synonyms-heading">Synonyms:</h4>
                <p className="Synonyms-list">{props.synonyms.join(", ")}</p>
            </div>
        );
    }else{
        return null;
    }
}
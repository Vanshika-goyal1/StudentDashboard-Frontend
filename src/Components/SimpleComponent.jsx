import React from "react";
export const SimpleComponent = (props) =>{
    const {authorName} = props;
    return(
        <div>
            <p>This page is under Development by {authorName}</p>
        </div>
    )
}
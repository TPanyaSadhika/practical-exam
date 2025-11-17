import React from 'react';

function SmallBox({className, text}){
    return <div className={'small-box ${className}'}>{text}</div>;
}
export default SmallBox;

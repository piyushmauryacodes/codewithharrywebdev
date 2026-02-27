import React from 'react'
import "./card.css"
const Cards = (props) => {
    return (
            <div className='card'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDs4_Ax5n1qWcYswFyxuZ16o4h1oKu75nYgg&s" width={290} style={{border: " 2px solid red"}} alt="" />
                <h1>{props.title}</h1>
                <p>{props.description}</p>
            </div>
    )
}

export default Cards

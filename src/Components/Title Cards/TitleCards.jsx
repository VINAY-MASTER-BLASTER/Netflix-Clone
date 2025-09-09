import React from 'react'
import './TitleCards.css'
import Card_data from '../../assets/cards/Cards_data'
const TitleCards = () => {
  return (
    <div className='TitleCards'>
        <h2>Popoular on Netflix</h2>
        <div className="Card-list">
          {Card_data.map((Card,index)=>{
            return  <div className='Card' key={index}>
              <img src={Card.image} alt="" />
              <p>{Card.name}</p>
            </div>
          })
          }
        </div>
    </div>
  )
}

export default TitleCards
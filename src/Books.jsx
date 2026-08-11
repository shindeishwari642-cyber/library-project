import React from 'react'

const Books = () => {
  return (
    <div id='u'>
      <div><b>All Books</b></div><br></br><br></br>

       <br></br><br></br>
      <div className='g'>
      <div>
        <img className='hh'src="https://images-eu.ssl-images-amazon.com/images/I/617lxveUjYL._AC_UL232_SR232,232_.jpg" alt="" />
      <b>The Alchemist</b>
      <p>Paulo Coelho</p>
      <button id='v'>Add to Cart</button><br></br><br></br>
      <button className='u'>Interested</button>
      </div>
      
       <div>
        <img className='hhh'src="https://m.media-amazon.com/images/I/813lkFoLOXL._SY342_.jpg" alt="" />
      <b>Atomic Habits</b>
      <p>James Clear</p>
      <button id='v'>Add to Cart</button><br></br><br></br>
      <button className='u'>Interested</button>
      </div>
        
        <div>
          <img className='tk'src="https://m.media-amazon.com/images/I/71m88k0bKzL._SL1500_.jpg" alt="" />
      <b>The Power of your<br></br>Subconscious Mind</b>
      <p>Joseph Murphy</p>
      <button id='v'>Add to Cart</button><br></br><br></br>
      <button className='u'>Interested</button>
      </div>

       <div>
        <img className='td'src="https://rukminim2.flixcart.com/image/832/832/xif0q/book/g/f/v/rich-dad-poor-dad-original-imahhhjwhexfd4w6.jpeg?q=70&crop=false" alt="" />
      <b>Rich Dad Poor Dad</b>
      <p>Robert T.Kiyosaki</p>
      <button id='v'>Add to Cart</button><br></br><br></br>
      <button className='u'>Interested</button>
      </div>
      </div>
    </div>
  )
}

export default Books

import React, { useRef } from 'react'
import './Popular.css'
import data_products from '../../Data/all_product'
import Item from '../Item/Item'

const Popular = () => {
  const rowRef = useRef(null)

  const slide = (direction) => {
    if (!rowRef.current) return
    rowRef.current.scrollBy({
      left: direction * 420,
      behavior: 'smooth',
    })
  }

  return (
    <div className="Popular">
      <h1>Popular In ALL</h1>

      <div className="popular-carousel">
        <button
          type="button"
          className="carousel-nav-btn prev"
          aria-label="Scroll left"
          onClick={() => slide(-1)}
        >
          ‹
        </button>

        <div className="popular-item" ref={rowRef}>
          {data_products.map((item, i) => (
            <Item
              key={item.id ?? i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-nav-btn next"
          aria-label="Scroll right"
          onClick={() => slide(1)}
        >
          ›
        </button>
      </div>
    </div>
  )
}

export default Popular

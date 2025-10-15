import React, { useState } from 'react'
import '@google/model-viewer'

export default function ProductCard({ product }: { product: any }){
  const [idx, setIdx] = useState(0)

  return (
    <div className="product-card bg-white rounded-2xl p-4 shadow-sm">
      <div className="product-inner rounded-xl overflow-hidden">
        <div className="relative">
          {product.model ? (
            <model-viewer src={product.model} alt={product.title} ar auto-rotate camera-controls style={{width:'100%', height: 320}}/>
          ) : (
            <div className="product-image h-80 w-full flex items-center justify-center bg-gray-100">
              <img src={product.images[idx]} alt={product.title} className="max-h-72 object-contain" />
            </div>
          )}

          <div className="absolute bottom-2 left-2 right-2 flex gap-2 justify-center">
            {product.images.map((src:string, i:number)=> (
              <button key={i} onMouseEnter={()=>setIdx(i)} className={`w-12 h-12 rounded-lg overflow-hidden border ${i===idx? 'ring-2 ring-offset-2 ring-indigo-500':''}`}>
                <img src={src} alt="thumb" className="w-full h-full object-cover"/>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 px-2">
          <h3 className="text-lg font-medium">{product.title}</h3>
          <p className="text-sm text-gray-500 mt-1">{product.description}</p>
          <div className="mt-3 flex items-center justify-between">
            <div className="text-xl font-semibold">{product.price} €</div>
            <div className="flex gap-2">
              <a href={`https://t.me/fashionkiiiillllabot?text=Здравствуйте,+интересует+${encodeURIComponent(product.title)}`} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Написать</a>
              <button className="px-3 py-2 border rounded-md">Купить</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

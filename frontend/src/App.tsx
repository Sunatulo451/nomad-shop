import React, { useEffect, useState } from 'react'
import ProductCard from './components/ProductCard'
import ChatWidget from './components/ChatWidget'
import ContactForm from './components/ContactForm'

type Product = {
  id: string;
  title: string;
  price: number;
  images: string[];
  model?: string;
  description?: string;
}

export default function App(){
  const [products, setProducts] = useState<Product[]>([])

  useEffect(()=>{
    fetch('/api/products').then(r=>r.json()).then(setProducts).catch(console.error)
  },[])

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Nomad Clothing</h1>
        <nav>
          <a className="mr-4" href="https://t.me/fashionkiiiillllabot">Telegram</a>
          <a href="#chat">Chat</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map(p=> <ProductCard key={p.id} product={p} />)}
        </div>
        
        <div className="max-w-md mx-auto">
          <ContactForm />
        </div>
      </main>

      <ChatWidget />
    </div>
  )
}

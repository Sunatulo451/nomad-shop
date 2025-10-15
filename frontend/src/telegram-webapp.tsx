import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

function WebApp(){
  // telegram web app SDK available when opened inside Telegram
  // window.Telegram.WebApp can be used for init and closing.
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Nomad — Telegram WebApp</h1>
      <p className="mt-2">Это страница, которая может быть запущена внутри Telegram как Web App. Здесь можно показать корзину и кнопку 'Checkout'.</p>
      <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded" onClick={()=>{ if((window as any).Telegram?.WebApp) (window as any).Telegram.WebApp.close(); }}>Закрыть WebApp</button>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<WebApp />)

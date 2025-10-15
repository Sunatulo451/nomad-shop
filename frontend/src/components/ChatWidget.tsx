import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

const socket = io(location.origin)

export default function ChatWidget(){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<any[]>([])
  const [text, setText] = useState('')

  useEffect(()=>{
    socket.on('message', (m:any)=> setMessages(prev=>[...prev,m]))
    socket.emit('join', {room: 'public'})
    return ()=>{ socket.off('message') }
  },[])

  function send(){
    if(!text) return
    socket.emit('message', { author: 'visitor', text })
    setText('')
  }

  return (
    <div id="chat" className="fixed right-6 bottom-6 w-80">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-3 bg-indigo-600 text-white flex items-center justify-between">
          <div>Чат с сайтом</div>
          <button onClick={()=>setOpen(o=>!o)}>{open? '—' : '+'}</button>
        </div>

        {open && (
          <div className="p-3">
            <div className="h-48 overflow-auto mb-2 border rounded p-2">
              {messages.map((m,i)=>(<div key={i} className="mb-1"><b>{m.author}:</b> {m.text}</div>))}
            </div>
            <div className="flex gap-2">
              <input value={text} onChange={e=>setText(e.target.value)} className="flex-1 border p-2 rounded" />
              <button onClick={send} className="px-3 py-2 bg-indigo-600 text-white rounded">Отправить</button>
            </div>
            <div className="mt-2 text-xs text-gray-500">Или: <a href="https://t.me/fashionkiiiillllabot" target="_blank">Написать в Telegram</a></div>
          </div>
        )}
      </div>
    </div>
  )
}

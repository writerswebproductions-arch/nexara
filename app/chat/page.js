'use client'
import { useState } from 'react'

export default function Chat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function sendMessage() {
    if (!input.trim()) return
    const userMessage = { role: 'user', content: input }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: newMessages })
    })

    const data = await res.json()
    setMessages([...newMessages, { role: 'assistant', content: data.reply }])
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#ffffff', fontFamily: 'sans-serif' }}>
      <div style={{ width: '260px', background: '#B8860B', padding: '20px', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ color: '#ffffff', fontSize: '20px', marginBottom: '20px' }}>NEXARA AI</h2>
        <button onClick={() => setMessages([])} style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.4)', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
          + New Chat
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '30px' }}>
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', marginTop: '100px', color: '#888' }}>
              <h2 style={{ color: '#B8860B', fontSize: '28px' }}>How can I help you?</h2>
              <p>Ask me anything</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} style={{
              marginBottom: '20px',
              display: 'flex',
              justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start'
            }}>
              <div style={{
                maxWidth: '70%',
                padding: '12px 18px',
                borderRadius: '12px',
                background: m.role === 'user' ? '#B8860B' : '#f5f5f5',
                color: m.role === 'user' ? '#ffffff' : '#333333',
                fontSize: '15px',
                lineHeight: '1.6'
              }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ color: '#B8860B', fontSize: '14px', padding: '10px' }}>NEXARA is thinking...</div>
          )}
        </div>

        <div style={{ padding: '20px', borderTop: '1px solid #eee', display: 'flex', gap: '10px' }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Message NEXARA AI..."
            style={{ flex: 1, padding: '14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px', outline: 'none' }}
          />
          <button onClick={sendMessage} style={{
            background: '#B8860B',
            color: '#ffffff',
            border: 'none',
            padding: '14px 24px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '15px',
            fontWeight: 'bold'
          }}>Send</button>
        </div>
      </div>
    </div>
  )
}
import Link from 'next/link'

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      background: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: '#B8860B',
          marginBottom: '10px'
        }}>NEXARA AI</h1>
        <p style={{
          fontSize: '18px',
          color: '#888',
          marginBottom: '40px'
        }}>Your intelligent AI assistant</p>
        <Link href="/chat" style={{
          background: '#B8860B',
          color: '#ffffff',
          padding: '14px 40px',
          borderRadius: '8px',
          textDecoration: 'none',
          fontSize: '16px',
          fontWeight: 'bold'
        }}>Start Chatting</Link>
      </div>
    </main>
  )
}
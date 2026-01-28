import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ChatButton(){
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)
  const [input, setInput] = React.useState('')
  const [messages, setMessages] = React.useState([
    { id: 1, from: 'bot', text: '안녕하세요! CampOps 도우미입니다. 예약이나 체크인을 도와드릴게요.' }
  ])
  const idRef = React.useRef(2)
  const bodyRef = React.useRef(null)

  React.useEffect(() => {
    if(bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [messages, open])

  function sendMessage(text){
    if(!text || !text.trim()) return
    const userMsg = { id: idRef.current++, from: 'user', text: text.trim() }
    setMessages(m => [...m, userMsg])
    setInput('')

    // simulate bot reply
    setTimeout(() => {
      const botReply = { id: idRef.current++, from: 'bot', text: `좋아요! '${text.trim()}' 관련 정보를 찾아볼게요. 예약하시려면 아래 버튼을 눌러주세요.`, action: { label: '예약하러 가기', to: '/sites' } }
      setMessages(m => [...m, botReply])
    }, 650)
  }

  function handleAction(to){
    setOpen(false)
    navigate(to)
  }

  return React.createElement(React.Fragment, null,
    React.createElement('div', { className: 'chat-widget', style: { display: open ? 'block' : 'none' } },
      React.createElement('div', { className: 'chat-widget-inner' },
        React.createElement('div', { className: 'chat-header' }, 'CampOps 도우미'),
        React.createElement('div', { className: 'chat-body', ref: bodyRef },
          messages.map(m => React.createElement('div', { key: m.id, className: `msg ${m.from}` },
            React.createElement('div', { className: 'msg-text' }, m.text),
            m.action ? React.createElement('div', { className: 'msg-action' }, React.createElement('button', { className: 'btn accent', onClick: () => handleAction(m.action.to) }, m.action.label)) : null
          ))
        ),
        React.createElement('div', { className: 'chat-input-row' },
          React.createElement('input', { className: 'chat-input', placeholder: '메시지를 입력해보세요 (예: 예약 도와줘)', value: input, onChange: (e) => setInput(e.target.value), onKeyDown: (e) => { if(e.key === 'Enter'){ sendMessage(input) } } }),
          React.createElement('button', { className: 'btn', onClick: () => sendMessage(input) }, '전송')
        )
      )
    ),

    React.createElement('button', { className: `chat-button ${open ? 'chat-button--open' : ''}`, onClick: () => setOpen(o => !o), 'aria-label': 'open chat' },
      React.createElement('svg', { width: 48, height: 48, viewBox: '0 0 48 48', xmlns: 'http://www.w3.org/2000/svg' },
        React.createElement('defs', null,
          React.createElement('radialGradient', { id: 'canopyGrad', cx: '50%', cy: '35%', r: '60%' }, React.createElement('stop', { offset: '0%', stopColor: '#d9f6d9' }), React.createElement('stop', { offset: '100%', stopColor: '#59a05a' })),
          React.createElement('linearGradient', { id: 'woodGrad', x1: '0', x2: '1' }, React.createElement('stop', { offset: '0%', stopColor: '#8b5a2b' }), React.createElement('stop', { offset: '100%', stopColor: '#7a4c24' })),
          React.createElement('linearGradient', { id: 'leafGrad', x1: '0', x2: '1' }, React.createElement('stop', { offset: '0%', stopColor: '#2b8a4a' }), React.createElement('stop', { offset: '100%', stopColor: '#1f6f39' }))
        ),
        // soft drop shadow behind character
        React.createElement('circle', { cx: 24, cy: 26, r: 19, fill: 'rgba(0,0,0,0.06)' }),

        // canopy / rounded tree-shape (main head)
        React.createElement('path', { d: 'M24 6 C15 6 10 14 12 18 C6 18 8 26 14 28 C12 34 18 36 24 36 C30 36 36 34 34 28 C40 26 42 18 36 18 C38 14 33 6 24 6 Z', fill: 'url(#canopyGrad)', stroke: 'rgba(0,0,0,0.06)', strokeWidth: 0.8 }),

        // trunk (small at bottom center)
        React.createElement('rect', { x: 20.6, y: 30.5, width: 6.8, height: 7, rx: 1.4, fill: 'url(#woodGrad)', stroke: 'rgba(0,0,0,0.06)', strokeWidth: 0.6 }),

        // left eye group (slightly lifted on canopy)
        React.createElement('g', { className: 'eye', transform: 'translate(0,0)' },
          React.createElement('ellipse', { cx: 18.6, cy: 18.6, rx: 2.6, ry: 3.0, fill: '#fff' }),
          React.createElement('circle', { cx: 18.6, cy: 18.2, r: 1.0, fill: '#163a1a' }),
          React.createElement('circle', { cx: 17.6, cy: 17.3, r: 0.45, fill: 'rgba(255,255,255,0.9)' })
        ),

        // right eye group
        React.createElement('g', { className: 'eye', transform: 'translate(0,0)' },
          React.createElement('ellipse', { cx: 29.4, cy: 18.6, rx: 2.6, ry: 3.0, fill: '#fff' }),
          React.createElement('circle', { cx: 29.4, cy: 18.2, r: 1.0, fill: '#163a1a' }),
          React.createElement('circle', { cx: 30.4, cy: 17.3, r: 0.45, fill: 'rgba(255,255,255,0.9)' })
        ),

        // subtle cheek highlights on canopy
        React.createElement('ellipse', { cx: 15.4, cy: 22.8, rx: 2.0, ry: 1.0, fill: 'rgba(255,255,255,0.12)' }),
        React.createElement('ellipse', { cx: 32.6, cy: 22.8, rx: 2.0, ry: 1.0, fill: 'rgba(255,255,255,0.12)' }),

        // mouth (open/closed)
        React.createElement('path', { d: open ? 'M18.8 24.8 C21.6 27.6 26.4 27.6 29.2 24.8' : 'M19.6 25.6 Q24 28 28.4 25.6', stroke: 'rgba(255,255,255,0.95)', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' }),

        // small ear/leaves at top-sides (cute ears)
        React.createElement('path', { d: 'M12.6 12 C10.6 10 9.8 12.8 11.8 14.2 C13.6 15.4 14.6 13.2 12.6 12 Z', fill: 'url(#leafGrad)', opacity: 0.98 }),
        React.createElement('path', { d: 'M35.4 12 C37.4 10 38.2 12.8 36.2 14.2 C34.4 15.4 33.4 13.2 35.4 12 Z', fill: 'url(#leafGrad)', opacity: 0.98 }),

        // small branch-hands on sides
        React.createElement('path', { d: 'M9 26 C6.6 24 6 26.6 8.2 27.8 C10.0 28.8 11.0 27.2 9 26 Z', fill: 'url(#leafGrad)', opacity: 0.96 }),
        React.createElement('path', { d: 'M39 26 C41.4 24 42 26.6 39.8 27.8 C38.0 28.8 37.0 27.2 39 26 Z', fill: 'url(#leafGrad)', opacity: 0.96 })
      )
    )
  )
}

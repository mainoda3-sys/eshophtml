import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login(){
  const nav = useNavigate()
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement('div', { className: 'header' }, React.createElement('div', { className: 'logo' }, 'CampOps')),
    React.createElement(
      'div',
      { style: { padding: 8 } },
      React.createElement('input', { placeholder: '이메일', style: { width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginBottom: 8 } }),
      React.createElement('input', { placeholder: '비밀번호', type: 'password', style: { width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginBottom: 8 } }),
      React.createElement('button', { className: 'btn', onClick: () => nav('/home') }, '로그인'),
      React.createElement('div', { style: { marginTop: 12, textAlign: 'center' } }, React.createElement(Link, { to: '/signup', style: { color: 'var(--camp-primary)' } }, '회원가입')),
      React.createElement('div', { style: { display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 } }, React.createElement('button', { className: 'btn ghost' }, 'Kakao'), React.createElement('button', { className: 'btn ghost' }, 'Naver'))
    )
  )
}

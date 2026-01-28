import React from 'react'

export default function Signup(){
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement('div', { className: 'header' }, React.createElement('div', { className: 'logo' }, 'CampOps')),
    React.createElement(
      'div',
      { style: { padding: 8 } },
      React.createElement('input', { placeholder: '이름', style: { width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginBottom: 8 } }),
      React.createElement('input', { placeholder: '이메일', style: { width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginBottom: 8 } }),
      React.createElement('input', { placeholder: '비밀번호', type: 'password', style: { width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginBottom: 8 } }),
      React.createElement('input', { placeholder: '전화번호', style: { width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginBottom: 8 } }),
      React.createElement('input', { placeholder: '차량번호', style: { width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginBottom: 8 } }),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0' } }, React.createElement('input', { type: 'checkbox' }), React.createElement('div', { className: 'muted' }, '약관에 동의합니다.')),
      React.createElement('button', { className: 'btn' }, '가입하기')
    )
  )
}

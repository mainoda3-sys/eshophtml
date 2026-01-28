import React from 'react'

export default function BookingForm(){
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement('h2', null, '예약하기'),
    React.createElement('div', { className: 'card' }, React.createElement('div', { className: 'muted' }, '날짜 선택'), React.createElement('div', { style: { height: 120, background: '#fafafa', borderRadius: 8, marginTop: 8 } })),
    React.createElement('div', { className: 'card' }, React.createElement('div', { className: 'muted' }, '게스트'), React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 } }, React.createElement('button', { className: 'btn ghost' }, '-'), React.createElement('div', { style: { fontWeight: 700 } }, '2'), React.createElement('button', { className: 'btn ghost' }, '+'))),
    React.createElement('div', { className: 'card' }, React.createElement('div', { className: 'muted' }, '차량 정보'), React.createElement('input', { placeholder: '차량번호', style: { width: '100%', padding: 10, borderRadius: 8, border: '1px solid #eee', marginTop: 8 } })),
    React.createElement('div', { style: { marginTop: 12 } }, React.createElement('button', { className: 'btn' }, '결제하기'))
  )
}

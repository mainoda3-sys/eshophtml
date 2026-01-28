import React from 'react'

const products = [
  {id:1,name:'아메리카노',price:'4,000'},
  {id:2,name:'핫도그',price:'3,500'},
  {id:3,name:'치킨버거',price:'7,500'}
]

export default function MenuPage(){
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement('h2', null, '메뉴'),
    React.createElement(
      'div',
      { style: { display: 'flex', gap: 12, overflowX: 'auto', padding: '8px 0' } },
      React.createElement('div', { className: 'card' }, '카페'),
      React.createElement('div', { className: 'card' }, '간식'),
      React.createElement('div', { className: 'card' }, '식사')
    ),
    React.createElement(
      'div',
      { style: { marginTop: 12 } },
      products.map(p => React.createElement(
        'div',
        { key: p.id, className: 'card', style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        React.createElement('div', null, React.createElement('div', { style: { fontWeight: 700 } }, p.name), React.createElement('div', { className: 'muted' }, p.price + '원')),
        React.createElement('button', { className: 'btn ghost' }, '+')
      ))
    )
  )
}

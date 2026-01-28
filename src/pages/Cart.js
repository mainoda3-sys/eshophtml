import React from 'react'

export default function Cart(){
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement('h2', null, '장바구니'),
    React.createElement('div', { className: 'card' }, React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between' } }, React.createElement('div', null, React.createElement('div', { style: { fontWeight: 700 } }, '아메리카노'), React.createElement('div', { className: 'muted' }, '1개')), React.createElement('div', null, '4,000원'))),
    React.createElement('div', { className: 'card' }, React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between' } }, React.createElement('div', null, '합계'), React.createElement('div', { style: { fontWeight: 700 } }, '4,000원'))),
    React.createElement('div', null, React.createElement('button', { className: 'btn' }, '주문하기'))
  )
}

import React from 'react'
import { NavLink } from 'react-router-dom'
import TentIcon from './icons/TentIcon'

const items = [
  {to:'/home', label:'홈'},
  {to:'/sites', label:'예약'},
  {to:'/menu', label:'주문'},
  {to:'/mypage', label:'마이'},
  {to:'/menu', label:'메뉴'}
]

export default function BottomNav(){
  return React.createElement(
    'div',
    { className: 'bottom-nav' },
    items.map(i => React.createElement(NavLink, { key: i.to, to: i.to, className: ({ isActive }) => isActive ? 'nav-item active' : 'nav-item' }, React.createElement('div', { style: { fontSize: 22, lineHeight: 1, color: 'var(--camp-success)' } }, React.createElement(TentIcon, { width: 28, height: 28, fill: 'var(--camp-success)' })), React.createElement('div', null, i.label)))
  )
}

import React from 'react'
import { Link } from 'react-router-dom'
import TentIcon from './icons/TentIcon'

export default function Header({title}){
  return React.createElement(
    'div',
    { className: 'header' },
    React.createElement('div', { className: 'logo' }, React.createElement('span', { className: 'logo-badge' }, React.createElement(TentIcon, { width: 28, height: 28, fill: 'var(--camp-success)' })), React.createElement('span', { style: { marginLeft: 10, fontWeight: 700 } }, 'CampOps')),
    React.createElement('div', { style: { display: 'flex', gap: 12, alignItems: 'center' } }, React.createElement('div', { style: { fontSize: 18 } }, '🔔'), React.createElement(Link, { to: '/mypage' }, React.createElement('div', { style: { width: 36, height: 36, borderRadius: 18, background: '#ddd' } })))
  )
}

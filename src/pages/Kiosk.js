import React from 'react'
import Header from '../components/Header.js'

export default function Kiosk(){
  return React.createElement('div', { className: 'screen' },
    React.createElement(Header, null),
    React.createElement('div', { className: 'card' }, React.createElement('div', { className: 'title' }, '키오스크 모드'), React.createElement('div', { className: 'muted' }, '현장용 빠른 체크인/조회 화면')),
    React.createElement('div', { className: 'card' }, '키오스크 UI(임시)')
  )
}

import React from 'react'
import Header from '../components/Header.js'

export default function Checkin(){
  return React.createElement('div', { className: 'screen' },
    React.createElement(Header, null),
    React.createElement('div', { className: 'card' }, React.createElement('div', { className: 'title' }, '빠른 체크인'), React.createElement('div', { className: 'muted' }, '예약 코드를 입력하고 체크인을 진행하세요')),
    React.createElement('div', { className: 'card' }, React.createElement('div', null, '체크인 폼(임시)'))
  )
}

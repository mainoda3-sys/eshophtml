import React from 'react'
import Header from '../components/Header.js'

export default function Reservations(){
  return React.createElement('div', { className: 'screen' },
    React.createElement(Header, null),
    React.createElement('div', { className: 'card' }, React.createElement('div', { className: 'title' }, '예약 목록'), React.createElement('div', { className: 'muted' }, '최근 예약을 확인하고 관리하세요')),
    React.createElement('div', { className: 'card' }, '예약 항목이 없습니다. 테스트용 항목을 추가하세요.')
  )
}

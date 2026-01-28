import React from 'react'
import Header from '../components/Header.js'

export default function AdminDashboard(){
  return React.createElement('div', { className: 'screen' },
    React.createElement(Header, null),
    React.createElement('div', { className: 'card' }, React.createElement('div', { className: 'title' }, '관리자 대시보드'), React.createElement('div', { className: 'muted' }, '운영 상태와 통계를 확인하세요')),
    React.createElement('div', { className: 'card' }, '요약 카드(임시)')
  )
}

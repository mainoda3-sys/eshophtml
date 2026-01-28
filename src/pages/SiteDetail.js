import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function SiteDetail(){
  const {id} = useParams()
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 } },
      React.createElement('h2', null, `사이트 #${id}`)
    ),
    React.createElement('div', { className: 'card', style: { height: 180, marginBottom: 12, background: '#ddd', borderRadius: 12 } }, '이미지 캐러셀 영역'),
    React.createElement(
      'div',
      { className: 'card' },
      React.createElement('div', { style: { fontWeight: 700 } }, '사이트 정보'),
      React.createElement('div', { className: 'muted' }, '크기: 6m x 6m · 전기 · 수도 · 화덕'),
      React.createElement('div', { style: { marginTop: 12 } }, React.createElement(Link, { to: '/booking' }, React.createElement('button', { className: 'btn accent', style: { width: '100%' } }, '예약하기')))
    )
  )
}

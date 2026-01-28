import React from 'react'
import SiteCard from '../components/SiteCard'

const sample = [
  {id:1,name:'솔숲 사이트(일반)',price:'40,000',desc:'잔디 / 전기',available:true},
  {id:2,name:'호수뷰 프리미엄',price:'80,000',desc:'호수 전망 / 전기/수도',available:false},
  {id:3,name:'차박존',price:'25,000',desc:'차박 전용 구역',available:true}
]

export default function SiteList(){
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 } },
      React.createElement('h2', null, '사이트 목록'),
      React.createElement('div', { className: 'muted' }, '지도 보기')
    ),
    React.createElement(
      'div',
      { style: { display: 'flex', gap: 8, marginBottom: 12 } },
      React.createElement('div', { className: 'card', style: { padding: '8px 12px' } }, '일반'),
      React.createElement('div', { className: 'card', style: { padding: '8px 12px' } }, '프리미엄'),
      React.createElement('div', { className: 'card', style: { padding: '8px 12px' } }, '차박')
    ),
    sample.map(s => React.createElement(SiteCard, { key: s.id, site: s }))
  )
}

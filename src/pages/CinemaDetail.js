import React from 'react'
import { useParams } from 'react-router-dom'

export default function CinemaDetail(){
  const {id} = useParams()
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement('h2', null, '영화 상세'),
    React.createElement('div', { className: 'card', style: { height: 220, background: '#ddd' } }, '포스터 영역'),
    React.createElement('div', { className: 'card' }, React.createElement('div', { style: { fontWeight: 700 } }, `영화 제목 #${id}`), React.createElement('div', { className: 'muted' }, '장르 · 러닝타임'), React.createElement('div', { style: { marginTop: 12 } }, React.createElement('button', { className: 'btn accent' }, '예매하기')))
  )
}

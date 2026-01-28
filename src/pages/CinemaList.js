import React from 'react'
import { Link } from 'react-router-dom'

const movies = [
  {id:1,title:'별빛 아래의 밤',rating:8.7},
  {id:2,title:'호숫가의 약속',rating:7.9}
]

export default function CinemaList(){
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement('h2', null, '드라이브인 영화'),
    React.createElement(
      'div',
      { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 } },
      movies.map(m => React.createElement(Link, { key: m.id, to: `/cinema/${m.id}`, className: 'card', style: { textDecoration: 'none', color: 'inherit' } }, React.createElement('div', { style: { height: 180, background: '#ddd', borderRadius: 8 } }), React.createElement('div', { style: { marginTop: 8, fontWeight: 700 } }, m.title), React.createElement('div', { className: 'muted' }, '평점 ' + m.rating)))
    )
  )
}

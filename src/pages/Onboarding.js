import React from 'react'
import { Link } from 'react-router-dom'

export default function Onboarding(){
  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement(
      'div',
      { className: 'center', style: { paddingTop: 40 } },
      React.createElement('div', { style: { fontSize: 48 } }, '🏕️'),
      React.createElement('h1', null, 'CampOps에 오신 것을 환영합니다'),
      React.createElement('p', { className: 'muted' }, 'AI 기반 스마트 캠핑장 관리 플랫폼')
    ),
    React.createElement(
      'div',
      { style: { marginTop: 32 } },
      React.createElement(
        'div',
        { className: 'card' },
        React.createElement('h2', null, 'AI 자동 입차'),
        React.createElement('p', { className: 'muted' }, '도착 즉시 차량을 자동으로 인식하고 입차를 처리합니다.')
      ),
      React.createElement(
        'div',
        { className: 'card' },
        React.createElement('h2', null, '드라이브인 영화'),
        React.createElement('p', { className: 'muted' }, '별빛 아래에서 영화를 즐기세요.')
      )
    ),
    React.createElement('div', { style: { position: 'absolute', left: 16, right: 16, bottom: 88 } }, React.createElement(Link, { to: '/home' }, React.createElement('button', { className: 'btn' }, '시작하기')))
  )
}

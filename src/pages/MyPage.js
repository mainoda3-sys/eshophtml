import React from 'react'
import Header from '../components/Header.js'

export default function MyPage(){
  return React.createElement('div', { className: 'screen' },
    React.createElement(Header, null),
    React.createElement('div', { className: 'card' }, React.createElement('div', { className: 'title' }, '내 정보'), React.createElement('div', { className: 'muted' }, '프로필과 예약 정보를 확인하세요')),
    React.createElement('div', { className: 'card' }, React.createElement('div', null, '이름: 김OO'), React.createElement('div', null, '이메일: example@campops.local'))
  )
}

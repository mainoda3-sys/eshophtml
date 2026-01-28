import React from 'react'
import Header from '../components/Header.js'
import TentIcon from '../components/icons/TentIcon.js'
import Modal from '../components/Modal.js'
import { Link } from 'react-router-dom'

export default function Home(){
  const [modalSite, setModalSite] = React.useState(null)

  return React.createElement(
    'div',
    { className: 'screen' },
    React.createElement(Header, null),

    // Hero
    React.createElement('div', { className: 'hero card' },
      React.createElement('div', { className: 'hero-inner' },
        React.createElement('div', { className: 'hero-illustration' }, React.createElement(TentIcon, { width: 48, height: 48, fill: 'white' })),
        React.createElement('div', null,
          React.createElement('h1', { className: 'hero-title' }, '편안한 캠핑, 간편한 예약'),
          React.createElement('div', { className: 'hero-sub' }, '모든 예약과 체크인을 한 곳에서 관리하세요')
        )
      ),
      React.createElement('div', { className: 'hero-cta' }, React.createElement(Link, { to: '/sites' }, React.createElement('button', { className: 'btn accent' }, '사이트 예약하기')))
    ),

    // Quick status card
    React.createElement('div', { className: 'card' },
      React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        React.createElement('div', null, React.createElement('div', { className: 'muted' }, '안녕하세요'), React.createElement('div', { style: { fontWeight: 700, fontSize: 18 } }, '김OO님')),
        React.createElement('div', { style: { textAlign: 'right' } }, React.createElement('div', { className: 'muted' }, '현재 예약'), React.createElement('div', { style: { fontWeight: 700 } }, '사이트 #12'))
      ),
      React.createElement('div', { style: { marginTop: 12 } }, React.createElement('div', { className: 'muted' }, '체크인까지'), React.createElement('div', { style: { fontWeight: 700 } }, '02:14:33'))
    ),

    // Feature grid
    React.createElement('div', { style: { marginTop: 12 }, className: 'card-grid' },
      React.createElement(Link, { to: '/cinemas', style: { textDecoration: 'none' } }, React.createElement('div', { className: 'feature-card' }, React.createElement('div', { className: 'title' }, '드라이브인 영화'), React.createElement('div', { className: 'muted' }, '오늘 상영중인 영화 확인'))),
      React.createElement(Link, { to: '/menu', style: { textDecoration: 'none' } }, React.createElement('div', { className: 'feature-card' }, React.createElement('div', { className: 'title' }, '주문하기'), React.createElement('div', { className: 'muted' }, '캠핑장 내 음식 주문'))),
      React.createElement(Link, { to: '/sites', style: { textDecoration: 'none' } }, React.createElement('div', { className: 'feature-card' }, React.createElement('div', { className: 'title' }, '부대시설'), React.createElement('div', { className: 'muted' }, '사우나 · 놀이터 · 편의시설'))),
      React.createElement(Link, { to: '/mypage', style: { textDecoration: 'none' } }, React.createElement('div', { className: 'feature-card' }, React.createElement('div', { className: 'title' }, '내 예약'), React.createElement('div', { className: 'muted' }, '예약 확인 · 변경')),
      ),
      React.createElement(Link, { to: '/reservations', style: { textDecoration: 'none' } }, React.createElement('div', { className: 'feature-card' }, React.createElement('div', { className: 'title' }, '예약 목록'), React.createElement('div', { className: 'muted' }, '전체 예약 보기'))),
      React.createElement(Link, { to: '/checkin', style: { textDecoration: 'none' } }, React.createElement('div', { className: 'feature-card' }, React.createElement('div', { className: 'title' }, '체크인'), React.createElement('div', { className: 'muted' }, '빠른 체크인 도구')))
    )
    ,
    // Demo site list (click card to open modal)
    (() => {
      const sampleSites = [
        { id: 1, name: '청나무글램핑', number: '#12', distance: '200m', status: 'available', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a3d0a4c4f5f8b2c6b7b6ef8c3d8b1a6' },
        { id: 2, name: '별빛오두막', number: '#07', distance: '350m', status: 'occupied', image: 'https://images.unsplash.com/photo-1502784444185-1f8a6a5b1b2a?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=7c3d6a2b5f6e4d3c2b1a0f9e8d7c6b5a' },
        { id: 3, name: '호수뷰캠프', number: '#03', distance: '120m', status: 'available', image: 'https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=2b4c6d8f0a1b3c5d6e7f8a9b0c1d2e3f' },
      ]

      return React.createElement('div', { className: 'site-grid' }, sampleSites.map(s => React.createElement('div', { key: s.id, className: 'site-card', onClick: () => setModalSite(s), role: 'button', style: { cursor: 'pointer' } },
        React.createElement('img', { className: 'site-thumb', src: s.image, alt: s.name }),
        React.createElement('div', { className: 'site-info' },
          React.createElement('div', { style: { fontWeight: 800, fontSize: 15 } }, s.name),
          React.createElement('div', { className: 'muted' }, `${s.number} · ${s.distance}`),
          React.createElement('div', { className: 'site-meta' }, React.createElement('span', { className: `badge ${s.status === 'available' ? 'available' : 'occupied'}` }, s.status === 'available' ? '예약가능' : '점유'), React.createElement('div', { style: { marginLeft: 'auto', fontWeight: 700 } }, '₩35,000'))
        )
      )))
    })(),

    // Reservation modal
    React.createElement(Modal, { open: modalSite !== null, onClose: () => setModalSite(null), title: modalSite ? modalSite.name : '' },
      modalSite ? React.createElement('div', null,
        React.createElement('div', { className: 'modal-site-row' },
          React.createElement('img', { className: 'modal-site-thumb', src: modalSite.image, alt: modalSite.name }),
          React.createElement('div', { className: 'modal-site-meta' },
            React.createElement('div', { style: { fontWeight: 800, fontSize: 16 } }, modalSite.name),
            React.createElement('div', { className: 'muted' }, `${modalSite.number} · ${modalSite.distance}`),
            React.createElement('div', { style: { marginTop: 8 } }, '간단한 설명: 잔디, 전기, 바베큐 포함')
          )
        ),
        React.createElement('div', { style: { marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
          React.createElement('div', { className: 'modal-price' }, '₩35,000 / 박'),
          React.createElement('div', null, React.createElement(Link, { to: `/site/${modalSite ? modalSite.id : ''}`, onClick: () => setModalSite(null) }, React.createElement('button', { className: 'btn accent' }, '예약하기')))
        )
      ) : null
    )
  )
}

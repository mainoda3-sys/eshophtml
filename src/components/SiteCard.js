import React from 'react'
import { Link } from 'react-router-dom'

export default function SiteCard({site}){
  return React.createElement(
    Link,
    { to: `/sites/${site.id}`, className: 'card site-card', style: { textDecoration: 'none', color: 'inherit' } },
    React.createElement('div', { className: 'site-thumb', style: { backgroundImage: `url(${site.img || ''})`, backgroundSize: 'cover', backgroundPosition: 'center' } }),
    React.createElement(
      'div',
      { className: 'site-info' },
      React.createElement(
        'div',
        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        React.createElement('div', { style: { fontWeight: 700 } }, site.name),
        React.createElement('div', { style: { fontWeight: 700 } }, site.price + '₩')
      ),
      React.createElement('div', { className: 'muted', style: { marginTop: 8 } }, site.desc),
      React.createElement('div', { style: { marginTop: 8 } }, React.createElement('span', { className: `badge ${site.available ? 'available' : 'occupied'}` }, site.available ? '가능' : '점유'))
    )
  )
}

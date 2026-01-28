import React from 'react'

export default function Modal({ open=false, onClose=() => {}, title='', children, actions=null }){
  if(!open) return null
  return React.createElement(
    'div',
    { className: 'modal-overlay', onClick: onClose },
    React.createElement('div', { className: 'modal', onClick: (e) => e.stopPropagation() },
      React.createElement('div', { className: 'modal-header' },
        React.createElement('div', { style: { fontWeight: 800 } }, title),
        React.createElement('button', { className: 'modal-close', onClick: onClose, 'aria-label':'close' }, '✕')
      ),
      React.createElement('div', { className: 'modal-body' }, children),
      actions ? React.createElement('div', { className: 'modal-actions' }, actions) : null
    )
  )
}

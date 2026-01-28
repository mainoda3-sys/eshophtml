import React from 'react'

export default function TreeIcon({width=20,height=20,fill='currentColor'}){
  return React.createElement(
    'svg',
    { xmlns: 'http://www.w3.org/2000/svg', width, height, viewBox: '0 0 24 24', fill: 'none', stroke: fill, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' },
    React.createElement('path', { d: 'M12 2c1.5 2 4 3.5 4 6 0 0-1 0-1 1 0 0 2 0 2 2 0 2-2 3-4 3h-1' }),
    React.createElement('path', { d: 'M6 14c0-2 2-2 2-2-1-1 0-2 0-2 0-2 2-4 4-6' }),
    React.createElement('path', { d: 'M12 22v-4' }),
    React.createElement('path', { d: 'M8 20h8' })
  )
}

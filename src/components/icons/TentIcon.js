import React from 'react'

export default function TentIcon({width=36,height=36,fill='currentColor'}){
  // A-frame / glamping-style tent icon inspired by the provided photo.
  // Designed to be clear at small sizes, use `fill` for canvas color.
  return React.createElement(
    'svg',
    { xmlns: 'http://www.w3.org/2000/svg', width, height, viewBox: '0 0 24 24', role: 'img', 'aria-label': 'tent icon' },
    // wooden deck
    // defs: gradients for sky, warm glow, vignette and star glow
    React.createElement('defs', null,
      React.createElement('linearGradient', { id: 'skyGrad', x1: '0', x2: '0', y1: '0', y2: '1' },
        React.createElement('stop', { offset: '0%', stopColor: '#1f3b78' }),
        React.createElement('stop', { offset: '50%', stopColor: '#3f63a6' }),
        React.createElement('stop', { offset: '100%', stopColor: '#8fb5e6' })
      ),
      React.createElement('radialGradient', { id: 'warmGlow', cx: '50%', cy: '45%', r: '40%' },
        React.createElement('stop', { offset: '0%', stopColor: 'rgba(255,230,180,0.98)' }),
        React.createElement('stop', { offset: '40%', stopColor: 'rgba(255,220,140,0.6)' }),
        React.createElement('stop', { offset: '100%', stopColor: 'rgba(255,220,140,0.0)' })
      ),
      React.createElement('radialGradient', { id: 'vignette', cx: '50%', cy: '40%', r: '70%' },
        React.createElement('stop', { offset: '45%', stopColor: 'rgba(0,0,0,0.0)' }),
        React.createElement('stop', { offset: '100%', stopColor: 'rgba(0,0,0,0.36)' })
      ),
      React.createElement('radialGradient', { id: 'starGlow', cx: '50%', cy: '50%', r: '50%' },
        React.createElement('stop', { offset: '0%', stopColor: 'rgba(255,255,255,0.95)' }),
        React.createElement('stop', { offset: '100%', stopColor: 'rgba(255,255,255,0.0)' })
      )
    ),
    // sky background (gives dusk/dawn feeling)
    React.createElement('rect', { x: 0, y: 0, width: 24, height: 24, fill: 'url(#skyGrad)' }),
    // moon (crescent) top-right
    React.createElement('g', { transform: 'translate(17,4) scale(0.9)' },
      React.createElement('circle', { cx: 0, cy: 0, r: 2.2, fill: 'rgba(255,245,200,0.95)' }),
      React.createElement('circle', { cx: 0.7, cy: -0.2, r: 2.2, fill: 'rgba(31,59,120,0.0)' })
    ),
    // soft star field
    React.createElement('g', { opacity: 0.9 },
      React.createElement('circle', { cx: 3.2, cy: 3.4, r: 0.28, fill: 'rgba(255,255,255,0.92)' }),
      React.createElement('circle', { cx: 5.8, cy: 2.8, r: 0.18, fill: 'rgba(255,255,255,0.85)' }),
      React.createElement('circle', { cx: 8.4, cy: 3.1, r: 0.14, fill: 'rgba(255,255,255,0.75)' }),
      React.createElement('circle', { cx: 16.2, cy: 2.6, r: 0.22, fill: 'rgba(255,255,255,0.9)' }),
      React.createElement('circle', { cx: 19.4, cy: 3.6, r: 0.16, fill: 'rgba(255,255,255,0.78)' }),
      React.createElement('circle', { cx: 13.6, cy: 1.8, r: 0.12, fill: 'rgba(255,255,255,0.7)' })
    ),
    // subtle ground shadow
    React.createElement('ellipse', { cx: 12, cy: 20.4, rx: 7.2, ry: 0.8, fill: 'rgba(0,0,0,0.06)' }),
    // left / right tree silhouettes for framing
    React.createElement('g', { fill: 'rgba(6,20,36,0.9)' },
      // left trees
      React.createElement('path', { d: 'M1.6 16.6 L3.2 13.2 L2.2 13.2 L3.8 10.4 L2.4 10.4 L4.6 7.2 L5.2 7.2 L3.9 11.2 L5.4 11.2 L3.8 15.0 Z' }),
      React.createElement('path', { d: 'M2.8 16.6 L4.5 13.8 L3.8 13.8 L5.2 11.4 L4.1 11.4 L6.2 8.2 L6.8 8.2 L5.1 12.4 L6.6 12.4 L4.8 16.6 Z' }),
      // right trees
      React.createElement('path', { d: 'M20.4 16.6 L18.8 13.2 L19.8 13.2 L18.2 10.4 L19.6 10.4 L17.4 7.2 L16.8 7.2 L18.1 11.2 L16.6 11.2 L18.2 15.0 Z' }),
      React.createElement('path', { d: 'M19.2 16.6 L17.5 13.8 L18.2 13.8 L16.8 11.4 L17.9 11.4 L15.8 8.2 L15.2 8.2 L16.9 12.4 L15.4 12.4 L17.2 16.6 Z' })
    ),
    // warm glow behind tent to make interior feel lit
    React.createElement('circle', { cx: 12, cy: 11.2, r: 3.6, fill: 'url(#warmGlow)' }),
    // outer tent (large triangle)
    React.createElement('path', { d: 'M12 3 L3.5 16.5 L20.5 16.5 Z', fill: fill, stroke: 'rgba(0,0,0,0.14)', strokeWidth: 0.9 }),
    // subtle inner fabric highlight
    React.createElement('path', { d: 'M12 4.2 L5 15.2 L19 15.2 Z', fill: '#ffffff', opacity: 0.06 }),
    // doorway flap (slightly inward shape) to suggest an open, lit interior
    React.createElement('path', { d: 'M11.2 7.6 L12 12.4 L12.8 7.6 L16.4 14.2 L7.6 14.2 Z', fill: 'rgba(255,255,255,0.94)' }),
    // inner glow to mimic warm interior light
    React.createElement('ellipse', { cx: 12, cy: 11.4, rx: 1.4, ry: 2.4, fill: 'rgba(255,245,220,0.92)' }),
    // center pole for structure
    React.createElement('line', { x1: 12, y1: 3, x2: 12, y2: 16.5, stroke: 'rgba(0,0,0,0.18)', strokeWidth: 0.8, strokeLinecap: 'round' }),
    // side ropes / stakes
    React.createElement('line', { x1: 5.2, y1: 15.2, x2: 3.6, y2: 18, stroke: 'rgba(0,0,0,0.12)', strokeWidth: 0.7 }),
    React.createElement('line', { x1: 18.8, y1: 15.2, x2: 20.4, y2: 18, stroke: 'rgba(0,0,0,0.12)', strokeWidth: 0.7 }),
    // string lights across the top - a few warm bulbs
    React.createElement('path', { d: 'M4.2 6.4 C7.2 7.4 9.6 7.8 12 7.6 C14.4 7.4 16.8 6.8 19.8 6.2', fill: 'none', stroke: 'rgba(255,245,200,0.12)', strokeWidth: 0.4, strokeLinecap: 'round' }),
    React.createElement('circle', { cx: 6.4, cy: 6.8, r: 0.44, fill: 'rgba(255,230,160,0.98)' }),
    React.createElement('circle', { cx: 9.2, cy: 7.1, r: 0.44, fill: 'rgba(255,230,160,0.98)' }),
    React.createElement('circle', { cx: 12, cy: 6.9, r: 0.44, fill: 'rgba(255,230,160,0.98)' }),
    React.createElement('circle', { cx: 14.8, cy: 6.6, r: 0.44, fill: 'rgba(255,230,160,0.98)' }),
    React.createElement('circle', { cx: 17.6, cy: 6.2, r: 0.44, fill: 'rgba(255,230,160,0.98)' }),
    // small picnic bench (simplified shapes)
    React.createElement('rect', { x: 14.2, y: 13.6, width: 4.2, height: 0.8, fill: 'rgba(0,0,0,0.14)' }),
    React.createElement('rect', { x: 14.6, y: 14.4, width: 0.4, height: 1, fill: 'rgba(0,0,0,0.14)' }),
    React.createElement('rect', { x: 17.8, y: 14.4, width: 0.4, height: 1, fill: 'rgba(0,0,0,0.14)' }),
    // final outline for definition
    React.createElement('path', { d: 'M12 3 L3.5 16.5 L20.5 16.5 Z', fill: 'none', stroke: 'rgba(0,0,0,0.16)', strokeWidth: 0.9 })
  )
}

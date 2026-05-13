import React from 'react'

const ThemeContext = React.createContext({
  theme: 'light',
  toggle: () => {}
})

export default ThemeContext

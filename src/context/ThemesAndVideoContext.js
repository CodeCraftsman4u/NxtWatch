import React from 'react'

const ThemesAndVideoContext = React.createContext({
  isDarkTheme: false,
  savedVideos: [],
  activeTab: '',
  toggleTheme: () => {},
  changeTab: () => {},
  addVideo: () => {},
})

export default ThemesAndVideoContext

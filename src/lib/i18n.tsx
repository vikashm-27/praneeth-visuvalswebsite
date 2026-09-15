export function useLang() {
  return {
    lang: 'en',
    setLang: () => {},
    t: (key: string) => {
      if (key === 'intro.scroll') return 'Scroll to enter'
      return key
    },
  }
}

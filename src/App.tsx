import { ThemeProvider } from './components/theme/theme-provider'
import { PaletteProvider } from './components/theme/palette-provider'
import Layout from './components/layout'
import UserDashboardPage from './pages/user-dashboard'

function App() {
  return (
    <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
      <PaletteProvider defaultPalette='default' storageKey='vite-ui-palette'>
        <Layout>
          <UserDashboardPage />
        </Layout>
      </PaletteProvider>
    </ThemeProvider>
  )
}

export default App

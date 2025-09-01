import NameDisplay from './components/NameDisplay'

export default function App() {
  return (
    <main className="app">
      <h1>Name Display</h1>
      <p className="tagline">Type your name below — it will appear live as you type.</p>
      <NameDisplay />
      <footer className="footer"><small>Built with Vite + React</small></footer>
    </main>
  )
}

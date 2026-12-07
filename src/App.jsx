import TitleMirror from "./components/TitleMirror.jsx"
import SavedNote from "./components/SavedNote.jsx"

function App() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Effects Lab</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <TitleMirror />
        <SavedNote />
      </div>
    </main>
  )
}

export default App

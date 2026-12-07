import { useEffect, useState } from "react"

function TitleMirror() {
  const [title, setTitle] = useState("")

  // The browser tab is outside React, so it is updated in an Effect after render
  useEffect(() => {
    const trimmed = title.trim()
    document.title = trimmed === "" ? "Effects Lab" : trimmed
  }, [title])

  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-lg font-semibold text-blue-700">Title mirror</h2>
      <label htmlFor="title-input" className="mb-1 block text-sm">
        Type something and watch the browser tab
      </label>
      <input
        id="title-input"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="w-full rounded border p-2"
      />
    </section>
  )
}

export default TitleMirror

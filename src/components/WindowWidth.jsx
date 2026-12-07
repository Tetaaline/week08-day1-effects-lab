import { useEffect, useState } from "react"

function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth)

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-lg font-semibold text-blue-700">Window width</h2>
      <p className="text-4xl font-bold">{width}px</p>
      <p className="text-sm text-gray-500">Resize the browser window to see it change.</p>
    </section>
  )
}

export default WindowWidth

import { useEffect, useRef } from 'react'

const tools = [['Bold', 'bold'], ['Italic', 'italic'], ['Heading', 'formatBlock', 'h3'], ['Bullets', 'insertUnorderedList'], ['Numbered', 'insertOrderedList']]

export default function RichTextEditor({ initialValue, onChange }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.innerHTML = initialValue }, [])

  const run = (command, value) => {
    ref.current.focus()
    document.execCommand(command, false, value)
    onChange(ref.current.innerHTML)
  }

  return (
    <div className="field">
      <label id="jd-label">Job description</label>
      <div className="tag-row">
        {tools.map(([label, command, value]) => (
          <button key={label} type="button" className="tag" onMouseDown={(e) => e.preventDefault()} onClick={() => run(command, value)}>{label}</button>
        ))}
      </div>
      <div ref={ref} className="plain-input" style={{ minHeight: 120, paddingLeft: 24 }} contentEditable role="textbox"
        aria-multiline="true" aria-labelledby="jd-label" onInput={() => onChange(ref.current.innerHTML)} />
    </div>
  )
}

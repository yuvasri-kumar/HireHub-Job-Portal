import { useEffect, useRef } from 'react'

const tools = [
  ['Bold', 'bold'],
  ['Italic', 'italic'],
  ['Heading', 'formatBlock', 'h3'],
  ['Bullets', 'insertUnorderedList'],
  ['Numbered', 'insertOrderedList'],
]

export default function RichTextEditor({ initialValue = '', onChange }) {
  const ref = useRef(null)

  // Keep the editable surface in sync when an employer opens a different job to edit.
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== (initialValue || '')) {
      ref.current.innerHTML = initialValue || ''
    }
  }, [initialValue])

  const run = (command, value) => {
    if (!ref.current) return
    ref.current.focus()
    document.execCommand(command, false, value)
    onChange?.(ref.current.innerHTML)
  }

  return (
    <div className="field">
      <label id="jd-label">Job description</label>
      <div className="tag-row" role="toolbar" aria-label="Job description formatting">
        {tools.map(([label, command, value]) => (
          <button
            key={label}
            type="button"
            className="tag"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => run(command, value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        className="plain-input"
        style={{ minHeight: 120, paddingLeft: 24 }}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-labelledby="jd-label"
        onInput={() => onChange?.(ref.current?.innerHTML || '')}
      />
    </div>
  )
}

import { useState } from 'react'

export default function NameDisplay() {
  const [name, setName] = useState('')

  return (
    <section className="name-display" aria-label="Name input and preview">
      <label htmlFor="nameInput" className="label">Your name</label>
      <input
        id="nameInput"
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Type your name..."
        className="input"
        aria-label="Type your name"
        autoComplete="off"
      />
      <div className="preview" aria-live="polite">
        <p className="preview-label">Preview:</p>
        <p className="preview-value">{name}</p>
      </div>
    </section>
  )
}

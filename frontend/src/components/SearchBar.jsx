import { useState } from 'react'
import { Search, MapPin } from 'lucide-react'

export default function SearchBar({ onSearch, initialTitle = '', initialLocation = '' }) {
  const [title, setTitle] = useState(initialTitle)
  const [location, setLocation] = useState(initialLocation)

  const submit = (e) => {
    e.preventDefault()
    onSearch({ title: title.trim(), location: location.trim() })
  }

  return (
    <form className="search-bar" onSubmit={submit} role="search">
      <label className="search-field">
        <Search size={18} />
        <input
          type="text"
          placeholder="Job title or keyword"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Job title or keyword"
        />
      </label>
      <label className="search-field">
        <MapPin size={18} />
        <input
          type="text"
          placeholder="City or remote"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          aria-label="Location"
        />
      </label>
      <button type="submit" className="btn btn-primary btn-lg">Search jobs</button>
    </form>
  )
}

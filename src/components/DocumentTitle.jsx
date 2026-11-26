//9
import { useState } from 'react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const DocumentTitle = () => {
  const [title, setTitle] = useState('My Website')

  useDocumentTitle(title)

  return (
    <div>
      <h2>useDocumentTitle Example</h2>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter page title"
      />

      <p>Current title: {title}</p>
    </div>
  )
}

export default DocumentTitle

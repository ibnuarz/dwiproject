import React from 'react'
import { useSlate } from 'slate-react'
import { Editor, Transforms, Range } from 'slate'

const RichTextLink = ({ attributes, children, element }) => {
  const editor = useSlate()

  const removeLink = () => {
    Transforms.unwrapNodes(editor, {
      match: (n) => n.type === 'link',
    })
  }

  return (
    <span {...attributes} style={{ position: 'relative', display: 'inline' }}>
      <a
        href={element.url}
        style={{
          color: '#0066cc',
          textDecoration: 'underline',
          cursor: 'pointer',
        }}
        onClick={(e) => {
          e.preventDefault()
          const shouldRemove = window.confirm(
            `Link ke: ${element.url}\n\nKlik OK untuk hapus link, Cancel untuk buka URL`
          )
          if (shouldRemove) {
            removeLink()
          } else {
            window.open(element.url, '_blank')
          }
        }}
      >
        {children}
      </a>
    </span>
  )
}

export default RichTextLink

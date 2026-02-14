import React from 'react'
import { useSlate } from 'slate-react'
import { Editor, Transforms, Element as SlateElement } from 'slate'

const InsertLinkButton = () => {
  const editor = useSlate()

  const insertLink = () => {
    const url = window.prompt('Masukkan URL:')
    if (!url) return

    const { selection } = editor
    const isCollapsed = selection && selection.anchor.offset === selection.focus.offset

    if (isCollapsed) {
      const text = window.prompt('Masukkan text untuk link:')
      if (!text) return

      // Insert new link with text
      const link = {
        type: 'link',
        url,
        children: [{ text }],
      }
      Transforms.insertNodes(editor, link)
    } else {
      // Wrap selected text with link
      wrapLink(editor, url)
    }
  }

  const wrapLink = (editor, url) => {
    const { selection } = editor
    const isCollapsed = selection && selection.anchor.offset === selection.focus.offset

    const link = {
      type: 'link',
      url,
      children: isCollapsed ? [{ text: url }] : [],
    }

    if (isCollapsed) {
      Transforms.insertNodes(editor, link)
    } else {
      Transforms.wrapNodes(editor, link, { split: true })
      Transforms.collapse(editor, { edge: 'end' })
    }
  }

  return (
    <button
      type="button"
      onMouseDown={(event) => {
        event.preventDefault()
        insertLink()
      }}
      className="rich-text-link-button"
      style={{
        padding: '6px 12px',
        margin: '0 4px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        background: '#fff',
        cursor: 'pointer',
        fontSize: '14px',
      }}
      title="Insert Link (Ctrl+K)"
    >
      🔗 Link
    </button>
  )
}

export default InsertLinkButton

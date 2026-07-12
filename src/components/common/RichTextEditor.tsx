import { useEffect } from "react"
import { EditorContent, useEditor } from "@tiptap/react"

import { editorExtensions } from "./editor/editor.extensions"
import { EditorToolbar } from "./editor/EditorToolbar"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
}

export const RichTextEditor = ({ value, onChange }: RichTextEditorProps) => {
  const editor = useEditor({
    extensions: editorExtensions,

    content: value,

    immediatelyRender: false,

    editorProps: {
      attributes: {
        class:
          "min-h-[300px] rounded-b-md border border-t-0 p-4 focus:outline-none",
      },
    },

    onUpdate({ editor }) {
      onChange(editor.getHTML())
    },
  })

  useEffect(() => {
    if (!editor) return

    if (editor.getHTML() !== value) {
      editor.commands.setContent(value || "")
    }
  }, [editor, value])

  if (!editor) return null

  return (
    <div className="overflow-hidden rounded-md border">
      <EditorToolbar editor={editor} />

      <EditorContent editor={editor} />
    </div>
  )
}

import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Code2,
  Undo2,
  Redo2,
  Underline,
  Highlighter,
} from "lucide-react"

export const toolbarConfig = [
  {
    type: "button",

    icon: Bold,

    active: "bold",

    command: (editor: any) => editor.chain().focus().toggleBold().run(),
  },
  {
    type: "button",

    icon: Underline,

    active: "underline",

    command: (editor: any) => editor.chain().focus().toggleUnderline().run(),
  },

  {
    icon: Highlighter,

    active: "highlight",

    command: (editor: any) =>
      editor

        .chain()

        .focus()

        .toggleHighlight()

        .run(),
  },

  {
    type: "button",

    icon: Italic,

    active: "italic",

    command: (editor: any) => editor.chain().focus().toggleItalic().run(),
  },

  {
    type: "divider",
  },

  {
    type: "button",

    icon: Heading1,

    active: {
      name: "heading",
      level: 1,
    },

    command: (editor: any) =>
      editor
        .chain()
        .focus()
        .toggleHeading({
          level: 1,
        })
        .run(),
  },

  {
    type: "button",

    icon: Heading2,

    active: {
      name: "heading",
      level: 2,
    },

    command: (editor: any) =>
      editor
        .chain()
        .focus()
        .toggleHeading({
          level: 2,
        })
        .run(),
  },

  {
    type: "divider",
  },

  {
    type: "button",

    icon: List,

    active: "bulletList",

    command: (editor: any) => editor.chain().focus().toggleBulletList().run(),
  },

  {
    type: "button",

    icon: ListOrdered,

    active: "orderedList",

    command: (editor: any) => editor.chain().focus().toggleOrderedList().run(),
  },

  {
    type: "divider",
  },

  {
    type: "button",

    icon: Quote,

    active: "blockquote",

    command: (editor: any) => editor.chain().focus().toggleBlockquote().run(),
  },

  {
    type: "button",

    icon: Code2,

    active: "codeBlock",

    command: (editor: any) => editor.chain().focus().toggleCodeBlock().run(),
  },

  {
    type: "divider",
  },

  {
    type: "button",

    icon: Undo2,

    command: (editor: any) => editor.chain().focus().undo().run(),

    disabled: (editor: any) => !editor.can().chain().focus().undo().run(),
  },

  {
    type: "button",

    icon: Redo2,

    command: (editor: any) => editor.chain().focus().redo().run(),

    disabled: (editor: any) => !editor.can().chain().focus().redo().run(),
  },
]

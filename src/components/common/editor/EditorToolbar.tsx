import type { Editor } from "@tiptap/react"

import { toolbarConfig } from "./toolbar.config"
import { ToolbarButton } from "./ToolbarButton"
import { EditorDivider } from "./EditorDivider"

interface Props {
  editor: Editor
}

export const EditorToolbar = ({ editor }: Props) => {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b bg-muted/40 p-2">
      {toolbarConfig.map((item, index) => {
        if (item.type === "divider") {
          return <EditorDivider key={index} />
        }

        if (!item.icon) {
          return null
        }

        const active =
          typeof item.active === "string"
            ? editor.isActive(item.active)
            : item.active
              ? editor.isActive(item.active.name, {
                  level: item.active.level,
                })
              : false

        return (
          <ToolbarButton
            key={index}
            icon={item.icon}
            active={active}
            disabled={item.disabled?.(editor)}
            onClick={() => item.command(editor)}
          />
        )
      })}
    </div>
  )
}

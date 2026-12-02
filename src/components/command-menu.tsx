'use client'

import { Command } from 'cmdk'
import { useCallback, useEffect, useRef, useState } from 'react'
import { searchGroups } from '@/content/portfolio'
import { CloseIcon, SearchIcon } from './icons'

export function CommandMenu() {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')

  const open = useCallback(() => {
    if (!dialog.current?.open) {
      dialog.current?.showModal()
      input.current?.focus()
    }
  }, [])

  const close = useCallback(() => dialog.current?.close(), [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat || event.key.toLowerCase() !== 'k') return
      if (!event.metaKey && !event.ctrlKey) return

      const target = event.target
      const isEditing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      if (!dialog.current?.open && isEditing) return

      event.preventDefault()
      if (dialog.current?.open) close()
      else open()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [close, open])

  function navigate(href: string) {
    close()
    window.location.assign(href)
  }

  return (
    <>
      <button
        type="button"
        className="search-trigger"
        onClick={open}
        aria-label="Open command menu"
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <SearchIcon />
        <span>Search</span>
        <kbd>Ctrl/⌘ K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="command-dialog"
        aria-labelledby="command-title"
        onClose={() => setQuery('')}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <h2 id="command-title" className="sr-only">
          Command menu
        </h2>
        <Command
          label="Search portfolio links and projects"
          loop
          vimBindings={false}
          className="command-root"
        >
          <div className="command-input-row">
            <SearchIcon />
            <Command.Input
              ref={input}
              value={query}
              onValueChange={setQuery}
              placeholder="Search links and projects…"
            />
            <button
              type="button"
              className="icon-button"
              aria-label="Close command menu"
              onClick={close}
            >
              <CloseIcon />
            </button>
          </div>
          <Command.List className="command-list">
            <Command.Empty className="command-empty">No matching results.</Command.Empty>
            {searchGroups.map((group) => (
              <Command.Group key={group.heading} heading={group.heading}>
                {group.items.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={item.label}
                    keywords={item.keywords}
                    onSelect={() => navigate(item.href)}
                  >
                    <span>{item.label}</span>
                    <span className="command-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
          <div className="command-footer">
            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> Navigate
            </span>
            <span>
              <kbd>↵</kbd> Open
            </span>
            <span>
              <kbd>Esc</kbd> Close
            </span>
          </div>
        </Command>
      </dialog>
    </>
  )
}

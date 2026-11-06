import { createContext, type ReactNode } from 'react'

/**
 * The theme button and account menu, for pages to place on phones. The staff top bar holds them on
 * wide screens; on phones each page puts them just under the tabs (the title row on staff pages,
 * the summary card on the board), so they sit in the same spot everywhere.
 */
export const PageControls = createContext<ReactNode>(null)

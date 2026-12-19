import { screen } from '@testing-library/react'

/**
 * The text each cell of the table currently shows, in document order.
 *
 * @returns one entry per cell.
 */
const getCellTexts = () => screen.getAllByRole('cell').map((cell) => cell.textContent)

export const TableTestUtils = { getCellTexts }

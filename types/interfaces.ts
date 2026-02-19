/**
 * Defines common interfaces for services to promote consistency and enable
 * dependency inversion (the "D" in SOLID). By depending on these abstractions
 * rather than concrete implementations, consuming code becomes more modular,
 * testable, and easier to refactor.
 */

import { SpotifyTokenPayload } from '../services/spotifyTokenManager'
import { SpotifyData } from './websocket'
import { SpotifyCommand } from './core'

// --- Domain-Specific Types ---

// --- Composite Service Interfaces ---

/**
 * Combined interface for the Spotify service.
 */
export interface SpotifyService {
  /**
   * Returns the current state.
   * @returns {SpotifyData} The state object.
   */
  getState(): SpotifyData

  /**
   * Handles a command.
   * @param {SpotifyCommand} command - The command to handle.
   * @param {object} params - The command parameters.
   */
  handleCommand(
    command: SpotifyCommand,
    params: {
      deviceId?: string
      volume?: number
      playlistUri?: string
      contextUri?: string
    }
  ): void | Promise<void>

  /**
   * Starts the service's polling mechanism, if applicable.
   */
  startPolling?(): void

  /**
   * Stops the service's polling mechanism, if applicable.
   */
  stopPolling?(): void

  /**
   * Checks if the service is ready and initialized.
   * @returns {boolean} True if the service is ready, false otherwise.
   */
  isReady(): boolean

  /**
   * Cleans up resources used by the service, like intervals or timeouts.
   */
  cleanup?(): void

  /**
   * Handles the reception of new Spotify authentication tokens.
   * @param {SpotifyTokenPayload} tokens - The new token payload.
   * @returns {Promise<void>}
   */
  handleTokenUpdate(tokens: SpotifyTokenPayload): Promise<void>

  forcePollAndBroadcast(): void
}

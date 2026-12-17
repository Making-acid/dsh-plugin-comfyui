/**
 * Resolve the session's current working directory.
 *
 * Since DSH 0.2.1 the effective directory lives in the working-directory
 * service (`ctx.workingDirectory.get(session)`) and can change at runtime via
 * the `working_directory` tool; `session.header.cwd` only keeps the immutable
 * original project directory. Prefer the service and fall back to the header
 * so the plugin still works on older DSH releases.
 */

/**
 * @param {import('@deepseek-ai/cordis').Context | undefined} ctx
 * @param {any} exec - tool execution context (carries `agent.session`)
 * @returns {string | undefined} absolute directory, or undefined when unknown
 */
export function sessionCwd(ctx, exec) {
  const session = exec?.agent?.session
  if (session === undefined || session === null) return undefined
  try {
    const service = ctx?.get?.('workingDirectory')
    if (service !== undefined && typeof service.get === 'function') {
      const current = service.get(session)
      if (typeof current === 'string' && current.length > 0) return current
    }
  } catch {
    /* fall back to the immutable header directory */
  }
  const original = session?.header?.cwd
  return typeof original === 'string' && original.length > 0 ? original : undefined
}

import { Amplify } from 'aws-amplify'
import * as cognito from 'aws-amplify/auth'

/** Development against the local backend: it has no Cognito and accepts its ADMIN_TOKEN instead. */
export const LOCAL_ACCESS = import.meta.env.DEV && !import.meta.env.VITE_API_URL
const LOCAL_KEY = 'local-admin-token'

// The library keeps the session between visits and renews it. Cognito ends it after 24 hours at
// most, as set in pixanga-total-backend/infra/stack.ts.
// Public identifiers, not secrets: outputs of the PixangaBackendProd stack.
Amplify.configure({
  Auth: { Cognito: { userPoolId: 'us-east-1_ghGicK2GI', userPoolClientId: '3kctov1r2gtefmcofudjq8gl5b' } },
})

const session = new EventTarget()

/** Emails a one-time code. It does not reveal whether the account exists. */
export async function requestPasswordReset(email: string): Promise<void> {
  await cognito.resetPassword({ username: email })
}

export async function resetPassword(email: string, code: string, newPassword: string): Promise<void> {
  await cognito.confirmResetPassword({ username: email, confirmationCode: code, newPassword })
}

type EndReason = 'signed-out' | 'refused'

/** Runs when the administrator signs out or the API stops accepting the session. */
export function onSessionEnd(listener: (reason: EndReason) => void): () => void {
  const handle = (event: Event) => listener((event as CustomEvent<EndReason>).detail)
  session.addEventListener('end', handle)
  return () => session.removeEventListener('end', handle)
}

export async function getToken(): Promise<string | null> {
  if (LOCAL_ACCESS) return window.sessionStorage.getItem(LOCAL_KEY)
  const { tokens } = await cognito.fetchAuthSession()
  return tokens?.accessToken.toString() ?? null
}

export type SignInResult = 'done' | 'new-password'

export async function signIn(email: string, password: string): Promise<SignInResult> {
  if (LOCAL_ACCESS) {
    window.sessionStorage.setItem(LOCAL_KEY, password)
    return 'done'
  }
  const { nextStep } = await cognito.signIn({ username: email, password })
  if (nextStep.signInStep === 'DONE') return 'done'
  // The first sign-in uses a temporary password that must be replaced.
  if (nextStep.signInStep === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED') return 'new-password'
  throw new Error(`Unsupported sign-in step: ${nextStep.signInStep}`)
}

export async function setNewPassword(password: string): Promise<void> {
  const { isSignedIn } = await cognito.confirmSignIn({ challengeResponse: password })
  if (!isSignedIn) throw new Error('Unsupported sign-in step')
}

export async function endSession(reason: EndReason): Promise<void> {
  try {
    if (LOCAL_ACCESS) window.sessionStorage.removeItem(LOCAL_KEY)
    else await cognito.signOut()
  } finally {
    session.dispatchEvent(new CustomEvent('end', { detail: reason }))
  }
}


import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../lib/supabase'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Register a new user
  async function signUp(email, password) {
    loading.value = true
    error.value = null

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password
      })

      if (signUpError) throw signUpError

      user.value = data.user
      return data
    } catch (err) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  // Resend confirmation email
  async function resendConfirmationEmail(email) {
    loading.value = true
    error.value = null

    try {
      const { error: resendError } = await supabase.auth.resend({
        type: 'signup',
        email
      })

      if (resendError) throw resendError
    } catch (err) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  // Log in an existing user
  async function signIn(email, password) {
    loading.value = true
    error.value = null

    try {
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email,
          password
        })

      if (signInError) throw signInError

      user.value = data.user
      return data
    } catch (err) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  // Log out the current user
  async function signOut() {
    const { error: signOutError } = await supabase.auth.signOut()

    if (signOutError) throw signOutError

    user.value = null
  }

  return {
    user,
    loading,
    error,
    signUp,
    resendConfirmationEmail,
    signIn,
    signOut
  }
})

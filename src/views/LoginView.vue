
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const userStore = useUserStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const isRegistering = ref(false)
const isResending = ref(false)
const message = ref('')

async function handleSubmit() {
  message.value = ''

  if (isRegistering.value && password.value !== confirmPassword.value) {
    message.value = 'Passwords do not match.'
    return
  }

  try {
    if (isRegistering.value) {
      const data = await userStore.signUp(email.value, password.value)

      if (data.session) {
        router.push('/dashboard')
      } else {
        message.value = 'Please check your email to confirm your account.'
      }
    } else {
      await userStore.signIn(email.value, password.value)
      router.push('/dashboard')
    }
  } catch (err) {
    message.value = err.message
  }
}

// Resend confirmation email
async function handleResendConfirmation() {
  message.value = ''

  if (!email.value.trim()) {
    message.value = 'Please enter your email address first.'
    return
  }

  isResending.value = true

  try {
    await userStore.resendConfirmationEmail(email.value.trim())
    message.value = 'A new confirmation email has been sent. Please check your inbox.'
  } catch (err) {
    message.value = err.message
  } finally {
    isResending.value = false
  }
}
</script>

<template>
  <div class="auth-container">
    <h1>My To-Do App</h1>

    <h2>{{ isRegistering ? 'Create Account' : 'Welcome Back' }}</h2>

    <form @submit.prevent="handleSubmit">
      <input
        v-model="email"
        type="email"
        placeholder="Email address"
        required
      />

      <input
        v-model="password"
        type="password"
        placeholder="Password (minimum 6 characters)"
        minlength="6"
        required
      />

      <input
        v-if="isRegistering"
        v-model="confirmPassword"
        type="password"
        placeholder="Confirm Password"
        required
      />

      <button type="submit" :disabled="userStore.loading">
        {{ userStore.loading ? 'Please wait...' : isRegistering ? 'Sign Up' : 'Log In' }}
      </button>
    </form>

    <p v-if="message">{{ message }}</p>

    <button
      v-if="!isRegistering"
      type="button"
      @click="handleResendConfirmation"
      :disabled="isResending"
    >
      {{ isResending ? 'Sending...' : 'Resend Confirmation Email' }}
    </button>

    <p>
      {{ isRegistering ? 'Already have an account?' : "Don't have an account?" }}

      <button
        type="button"
        @click="isRegistering = !isRegistering; message = ''"
      >
        {{ isRegistering ? 'Log In' : 'Sign Up' }}
      </button>
    </p>
  </div>
</template>

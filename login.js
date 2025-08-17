// TPT Seller App - Login System
// Handles authentication, signup, and email confirmation

// Supabase Configuration
const SUPABASE_URL = "https://mcdgxnptzxdqtzwywoot.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jZGd4bnB0enhkcXR6d3l3b290Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUzMzkyNjEsImV4cCI6MjA3MDkxNTI2MX0.1Vh4XObStmZlvsmtGnSWhSzQduJLg5K2-lS5iXzHoF4"

// Initialize Supabase client
let supabase

// DOM Elements
const loginForm = document.getElementById('login-form')
const signupForm = document.getElementById('signup-form')
const emailConfirmation = document.getElementById('email-confirmation')
const errorMessage = document.getElementById('error-message')
const errorText = document.getElementById('error-text')
const confirmationEmail = document.getElementById('confirmation-email')

// Initialize the app
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🔐 Login system initializing...')
    
    try {
        // Initialize Supabase
        await initSupabase()
        
        // Check if user is already logged in
        await checkExistingSession()
        
        console.log('✅ Login system ready')
    } catch (error) {
        console.error('❌ Login system initialization failed:', error)
        showError('Failed to initialize authentication system')
    }
})

// Initialize Supabase client
async function initSupabase() {
    try {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
        console.log('✅ Supabase client initialized')
    } catch (error) {
        console.error('❌ Failed to initialize Supabase:', error)
        throw new Error('Failed to connect to authentication service')
    }
}

// Check if user already has an active session
async function checkExistingSession() {
    try {
        const { data: { session }, error } = await supabase.auth.getSession()
        
        if (error) {
            console.warn('⚠️ Session check failed:', error.message)
            return
        }
        
        if (session?.user) {
            console.log('✅ User already authenticated, redirecting to dashboard')
            // Redirect to dashboard if already logged in
            window.location.href = 'index.html'
        }
    } catch (error) {
        console.error('❌ Session check failed:', error)
    }
}

// Handle login form submission
async function handleLogin(event) {
    event.preventDefault()
    
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    
    if (!email || !password) {
        showError('Please fill in all fields')
        return
    }
    
    // Show loading state
    setLoginLoading(true)
    hideError()
    
    try {
        console.log('🔐 Attempting login for:', email)
        
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        })
        
        if (error) {
            throw error
        }
        
        if (data.user) {
            console.log('✅ Login successful for:', data.user.email)
            
            // Check if email is confirmed
            if (!data.user.email_confirmed_at) {
                showError('Please check your email and confirm your account before signing in')
                setLoginLoading(false)
                return
            }
            
            // Redirect to dashboard
            window.location.href = 'index.html'
        }
        
    } catch (error) {
        console.error('❌ Login failed:', error)
        
        let errorMessage = 'Login failed. Please try again.'
        
        if (error.message.includes('Invalid login credentials')) {
            errorMessage = 'Invalid email or password. Please check your credentials and try again.'
        } else if (error.message.includes('Email not confirmed')) {
            errorMessage = 'Please check your email and confirm your account before signing in.'
        } else if (error.message.includes('Too many requests')) {
            errorMessage = 'Too many login attempts. Please wait a moment and try again.'
        }
        
        showError(errorMessage)
        setLoginLoading(false)
    }
}

// Handle signup form submission
async function handleSignup(event) {
    event.preventDefault()
    
    const email = document.getElementById('signup-email').value
    const password = document.getElementById('signup-password').value
    const workspaceName = document.getElementById('workspace-name').value
    
    if (!email || !password || !workspaceName) {
        showError('Please fill in all fields')
        return
    }
    
    if (password.length < 6) {
        showError('Password must be at least 6 characters long')
        return
    }
    
    // Show loading state
    setSignupLoading(true)
    hideError()
    
    try {
        console.log('📝 Attempting signup for:', email)
        
        // Sign up the user
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    workspace_name: workspaceName
                }
            }
        })
        
        if (error) {
            throw error
        }
        
        if (data.user) {
            console.log('✅ Signup successful for:', data.user.email)
            
            // Show email confirmation screen
            showEmailConfirmation(email)
            
            // Create workspace (this would typically be done in a backend function)
            try {
                await createWorkspace(data.user.id, workspaceName)
                console.log('✅ Workspace created successfully')
            } catch (workspaceError) {
                console.warn('⚠️ Workspace creation failed:', workspaceError)
                // Don't fail the signup process if workspace creation fails
            }
        }
        
    } catch (error) {
        console.error('❌ Signup failed:', error)
        
        let errorMessage = 'Signup failed. Please try again.'
        
        if (error.message.includes('User already registered')) {
            errorMessage = 'An account with this email already exists. Please sign in instead.'
        } else if (error.message.includes('Password should be at least')) {
            errorMessage = 'Password must be at least 6 characters long.'
        } else if (error.message.includes('Invalid email')) {
            errorMessage = 'Please enter a valid email address.'
        }
        
        showError(errorMessage)
        setSignupLoading(false)
    }
}

// Create workspace for new user
async function createWorkspace(userId, workspaceName) {
    try {
        const { data, error } = await supabase
            .from('workspaces')
            .insert({
                owner_id: userId,
                name: workspaceName,
                plan: 'free',
                created_at: new Date().toISOString()
            })
            .select()
            .single()
        
        if (error) {
            throw error
        }
        
        return data
    } catch (error) {
        console.error('❌ Failed to create workspace:', error)
        throw error
    }
}

// Show email confirmation screen
function showEmailConfirmation(email) {
    confirmationEmail.textContent = email
    loginForm.classList.add('hidden')
    signupForm.classList.add('hidden')
    emailConfirmation.classList.remove('hidden')
    setSignupLoading(false)
}

// Show signup form
function showSignupForm() {
    loginForm.classList.add('hidden')
    signupForm.classList.remove('hidden')
    emailConfirmation.classList.add('hidden')
    hideError()
}

// Show login form
function showLoginForm() {
    loginForm.classList.remove('hidden')
    signupForm.classList.add('hidden')
    emailConfirmation.classList.add('hidden')
    hideError()
}

// Set login button loading state
function setLoginLoading(loading) {
    const button = document.getElementById('login-button')
    const buttonText = document.getElementById('login-button-text')
    const spinner = document.getElementById('login-spinner')
    
    if (loading) {
        button.disabled = true
        buttonText.textContent = 'Signing In...'
        spinner.classList.remove('hidden')
    } else {
        button.disabled = false
        buttonText.textContent = 'Sign In'
        spinner.classList.add('hidden')
    }
}

// Set signup button loading state
function setSignupLoading(loading) {
    const button = document.getElementById('signup-button')
    const buttonText = document.getElementById('signup-button-text')
    const spinner = document.getElementById('signup-spinner')
    
    if (loading) {
        button.disabled = true
        buttonText.textContent = 'Creating Account...'
        spinner.classList.remove('hidden')
    } else {
        button.disabled = false
        buttonText.textContent = 'Create Account'
        spinner.classList.add('hidden')
    }
}

// Show error message
function showError(message) {
    errorText.textContent = message
    errorMessage.classList.remove('hidden')
    errorMessage.classList.add('shake')
    
    // Remove shake animation after it completes
    setTimeout(() => {
        errorMessage.classList.remove('shake')
    }, 500)
}

// Hide error message
function hideError() {
    errorMessage.classList.add('hidden')
}

// Handle password reset (for future implementation)
function handlePasswordReset() {
    // This would be implemented for the "Forgot password?" functionality
    console.log('🔑 Password reset requested')
    showError('Password reset functionality coming soon!')
}

// Export functions for global access
window.handleLogin = handleLogin
window.handleSignup = handleSignup
window.showSignupForm = showSignupForm
window.showLoginForm = showLoginForm
window.handlePasswordReset = handlePasswordReset

// TPT Seller App - Vanilla JavaScript Version
// Complete working version with all features and authentication

// Supabase Configuration
const SUPABASE_URL = "https://mcdgxnptzxdqtzwywoot.supabase.co"
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jZGd4bnB0enhkcXR6d3l3b290Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUzMzkyNjEsImV4cCI6MjA3MDkxNTI2MX0.1Vh4XObStmZlvsmtGnSWhSzQduJLg5K2-lS5iXzHoF4"

// Initialize Supabase client
let supabase
let currentUser = null
let currentWorkspace = null
let currentPage = "dashboard"

// DOM Elements
const loadingScreen = document.getElementById("loadingScreen")
const errorScreen = document.getElementById("errorScreen")
const mainApp = document.getElementById("mainApp")
const errorMessage = document.getElementById("errorMessage")
const userEmail = document.getElementById("userEmail")
const workspaceName = document.getElementById("workspaceName")
const currentLanguageElement = document.getElementById("currentLanguage")
const languageMenu = document.getElementById("languageMenu")

// Translations
const translations = {
  en: {
    loading: "Loading TPT Seller App...",
    connectionError: "Connection Error",
    tryAgain: "Try Again",
    welcome: "Welcome back to",
    dashboard: "Dashboard",
    products: "Products",
    analytics: "Analytics",
    seo: "SEO",
    social: "Social",
    rankings: "Rankings",
    settings: "Settings",
    totalProducts: "Total Products",
    totalSales: "Total Sales",
    monthlyRevenue: "Monthly Revenue",
    activeKeywords: "Active Keywords",
    recentActivity: "Recent Activity",
    logout: "Logout",
    signOut: "Sign Out",
  },
  es: {
    loading: "Cargando App de Vendedores TPT...",
    connectionError: "Error de Conexión",
    tryAgain: "Intentar de Nuevo",
    welcome: "Bienvenido de vuelta a",
    dashboard: "Panel de Control",
    products: "Productos",
    analytics: "Análisis",
    seo: "SEO",
    social: "Social",
    rankings: "Clasificaciones",
    settings: "Configuración",
    totalProducts: "Total de Productos",
    totalSales: "Ventas Totales",
    monthlyRevenue: "Ingresos Mensuales",
    activeKeywords: "Palabras Clave Activas",
    recentActivity: "Actividad Reciente",
    logout: "Cerrar Sesión",
    signOut: "Salir",
  },
}

let currentLanguage = "en"

// Initialize the app
async function initApp() {
  console.log("🚀 Initializing TPT Seller App...")

  try {
    // Initialize Supabase
    await initSupabase()

    // Check authentication
    await checkAuth()

    // Show main app
    showMainApp()
  } catch (error) {
    console.error("❌ App initialization failed:", error)
    showError(error.message)
  }
}

// Initialize Supabase client
async function initSupabase() {
  console.log("🔧 Initializing Supabase...")

  try {
    // Create Supabase client
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    console.log("✅ Supabase client created successfully")

    // Test connection
    const { data, error } = await supabase
      .from("workspaces")
      .select("count")
      .limit(1)

    if (error) {
      console.warn("⚠️ Supabase connection test failed:", error.message)
      // Don't throw error here, continue with mock data
    } else {
      console.log("✅ Supabase connection test successful")
    }
  } catch (error) {
    console.error("❌ Failed to initialize Supabase:", error)
    throw new Error("Failed to connect to database service")
  }
}

// Check authentication status
async function checkAuth() {
  console.log("🔐 Checking authentication...")

  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession()

    if (error) {
      console.warn("⚠️ Session check failed:", error.message)
      // Redirect to login if no valid session
      redirectToLogin()
      return
    }

    if (session?.user) {
      currentUser = session.user
      console.log("✅ User authenticated:", currentUser.email)

      // Check if email is confirmed
      if (!currentUser.email_confirmed_at) {
        console.log("⚠️ Email not confirmed, redirecting to login")
        redirectToLogin()
        return
      }

      // Fetch workspace data
      await fetchWorkspace()
    } else {
      console.log("ℹ️ No active session, redirecting to login")
      redirectToLogin()
      return
    }
  } catch (error) {
    console.error("❌ Authentication check failed:", error)
    redirectToLogin()
    return
  }
}

// Redirect to login page
function redirectToLogin() {
  console.log("🔄 Redirecting to login...")
  window.location.href = "login.html"
}

// Fetch workspace data
async function fetchWorkspace() {
  if (!currentUser) return

  try {
    const { data, error } = await supabase
      .from("workspaces")
      .select("*")
      .eq("owner_id", currentUser.id)
      .single()

    if (error) {
      console.warn("⚠️ Failed to fetch workspace:", error.message)
      // Use mock data
      currentWorkspace = { name: "TPT Workspace", plan: "Free" }
    } else {
      currentWorkspace = data
      console.log("✅ Workspace data loaded:", currentWorkspace)
    }
  } catch (error) {
    console.error("❌ Workspace fetch failed:", error)
    currentWorkspace = { name: "TPT Workspace", plan: "Free" }
  }
}

// Show main application
function showMainApp() {
  console.log("🎉 Showing main application...")

  // Hide loading and error screens
  loadingScreen.classList.add("hidden")
  errorScreen.classList.add("hidden")

  // Show main app with fade-in animation
  mainApp.classList.remove("hidden")
  mainApp.classList.add("fade-in")

  // Update UI with user data
  updateUI()

  // Show default page
  showPage("dashboard")
}

// Update UI with user data
function updateUI() {
  if (currentUser) {
    userEmail.textContent = currentUser.email
  }

  if (currentWorkspace) {
    workspaceName.textContent = currentWorkspace.name
  }

  // Apply current language
  applyLanguage(currentLanguage)
}

// Show specific page
function showPage(pageName) {
  console.log("📄 Showing page:", pageName)

  // Hide all pages
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active")
  })

  // Show selected page
  const targetPage = document.getElementById(pageName + "-page")
  if (targetPage) {
    targetPage.classList.add("active")
  }

  // Update navigation active state
  document.querySelectorAll(".nav-item").forEach((navItem) => {
    navItem.classList.remove("active")
    navItem.classList.remove("bg-blue-50")
    navItem.classList.remove("text-gray-700")
    navItem.classList.add("text-gray-600")
  })

  // Activate current nav item
  const activeNavItem = document.querySelector(`[data-page="${pageName}"]`)
  if (activeNavItem) {
    activeNavItem.classList.add("active")
    activeNavItem.classList.add("bg-blue-50")
    activeNavItem.classList.add("text-gray-700")
    activeNavItem.classList.remove("text-gray-600")
  }

  currentPage = pageName
}

// Handle logout
async function handleLogout() {
  console.log("🚪 Logging out...")

  try {
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error("❌ Logout failed:", error)
      showError("Failed to logout. Please try again.")
      return
    }

    console.log("✅ Logout successful")

    // Clear local data
    currentUser = null
    currentWorkspace = null

    // Redirect to login
    window.location.href = "login.html"
  } catch (error) {
    console.error("❌ Logout error:", error)
    showError("An error occurred during logout.")
  }
}

// Show error screen
function showError(message) {
  console.error("🚨 Showing error:", message)

  errorMessage.textContent = message
  loadingScreen.classList.add("hidden")
  errorScreen.classList.remove("hidden")
  mainApp.classList.add("hidden")
}

// Retry connection
function retryConnection() {
  console.log("🔄 Retrying connection...")

  // Show loading screen
  errorScreen.classList.add("hidden")
  loadingScreen.classList.remove("hidden")

  // Reinitialize app
  setTimeout(() => {
    initApp()
  }, 1000)
}

// Language switching
function setLanguage(lang) {
  currentLanguage = lang
  currentLanguageElement.textContent = lang === "en" ? "English" : "Español"
  applyLanguage(lang)
  hideLanguageMenu()

  // Save preference
  localStorage.setItem("language", lang)
}

function applyLanguage(lang) {
  const t = translations[lang] || translations.en

  // Update text content
  document.querySelectorAll("[data-translate]").forEach((element) => {
    const key = element.getAttribute("data-translate")
    if (t[key]) {
      element.textContent = t[key]
    }
  })
}

function toggleLanguageMenu() {
  languageMenu.classList.toggle("hidden")
}

function hideLanguageMenu() {
  languageMenu.classList.add("hidden")
}

function toggleUserMenu() {
  const userMenu = document.getElementById("userMenu")
  userMenu.classList.toggle("hidden")
}

function hideUserMenu() {
  const userMenu = document.getElementById("userMenu")
  userMenu.classList.add("hidden")
}

// Close menus when clicking outside
document.addEventListener("click", (event) => {
  if (!event.target.closest(".relative")) {
    hideUserMenu()
    hideLanguageMenu()
  }
})

// Start the app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("📱 DOM loaded, starting app...")

  // Load saved language preference
  const savedLanguage = localStorage.getItem("language")
  if (savedLanguage && translations[savedLanguage]) {
    currentLanguage = savedLanguage
    currentLanguageElement.textContent =
      savedLanguage === "en" ? "English" : "Español"
  }

  // Initialize app
  initApp()
})

// Add some debugging info
console.log("🔍 Vanilla JavaScript version loaded")
console.log("📊 Supabase URL:", SUPABASE_URL)
console.log("🔑 Has Supabase Key:", !!SUPABASE_ANON_KEY)
console.log("🌍 Available Languages:", Object.keys(translations))

// Export functions for global access
window.showPage = showPage
window.handleLogout = handleLogout
window.setLanguage = setLanguage
window.toggleLanguageMenu = toggleLanguageMenu
window.toggleUserMenu = toggleUserMenu

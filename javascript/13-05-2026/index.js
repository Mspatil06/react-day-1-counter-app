const searchBtn = document.getElementById("searchBtn")
const usernameInput = document.getElementById("username")

const loader = document.getElementById("loader")
const profileCard = document.getElementById("profileCard")
const error = document.getElementById("error")

const avatar = document.getElementById("avatar")
const nameText = document.getElementById("name")
const bioText = document.getElementById("bio")

const followers = document.getElementById("followers")
const following = document.getElementById("following")
const repos = document.getElementById("repos")

const profileLink = document.getElementById("profileLink")

function showLoader() {
  loader.classList.remove("hidden")
  profileCard.classList.add("hidden")
  error.classList.add("hidden")
}

function hideLoader() {
  loader.classList.add("hidden")
}

function showError() {
  error.classList.remove("hidden")
  profileCard.classList.add("hidden")
}

function displayProfile(data) {
  avatar.src = data.avatar_url

  nameText.textContent = data.name || data.login

  bioText.textContent =
    data.bio || "This user has no bio available"

  followers.textContent = data.followers
  following.textContent = data.following
  repos.textContent = data.public_repos

  profileLink.href = data.html_url

  profileCard.classList.remove("hidden")
}

async function fetchProfile(username) {
  showLoader()

  try {
    const response = await fetch(
      `https://api.github.com/users/${username}`
    )

    if (!response.ok) {
      throw new Error("User not found")
    }

    const data = await response.json()

    hideLoader()
    displayProfile(data)
  } catch (err) {
    hideLoader()
    showError()
  }
}

searchBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim()

  if (username === "") {
    alert("Please enter a username")
    return
  }

  fetchProfile(username)
})

usernameInput.addEventListener("keypress", event => {
  if (event.key === "Enter") {
    searchBtn.click()
  }
})
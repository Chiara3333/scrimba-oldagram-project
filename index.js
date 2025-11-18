const button = document.querySelector('#btn')

const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatars/avatar-vangogh.jpg",
        post: "images/posts/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatars/avatar-courbet.jpg",
        post: "images/posts/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatars/avatar-ducreux.jpg",
        post: "images/posts/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

// Oggetto con elementi del DOM
const elements = {
    name: document.querySelector("#name"),
    username: document.querySelector("#username"),
    location: document.querySelector("#location"),
    avatar: document.querySelector("#avatar"),
    post: document.querySelector("#post"),
    comment: document.querySelector("#comment"),
    likes: document.querySelector("#likes"),
}

let currentIndex = 1 // Parte dal primo post

button.addEventListener('click', function() {
    const post = posts[currentIndex]

    for(let key in elements) {
        if(key === 'avatar' || key === 'post') {
            elements[key].src = post[key]
        } else {
            elements[key].textContent = post[key]
        }
    }
            currentIndex++
        if(currentIndex >= posts.length) {
            currentIndex =0
        }
    })
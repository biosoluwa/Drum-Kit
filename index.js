const keys = Array.from(document.querySelectorAll(`.key`))

keys.forEach(function(key){
    key.addEventListener('transitionend', removeTransition)
})


document.addEventListener('keydown', playSound)


function playSound(e){
    const key = document.querySelector(`.key[data-key = "${e.key}"]`)
    const audioElm = document.querySelector(`audio[data-key = "${e.key}"]`)
   if(key){
      audioElm.currentTime = 0
      audioElm.play()
      key.classList.add('playing')
  }
}

function removeTransition(e){
        if(e.propertyName === 'transform'){
            e.target.classList.remove('playing')
        }
}
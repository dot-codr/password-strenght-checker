let input = document.getElementById('passwordInput')    
let toggle = document.getElementById('toggle')
toggle.addEventListener('click', (e) => {
    if (input.type === 'password') {
    input.type = 'text';   // show the password
} else {
    input.type = 'password'; // hide the password
}
})
function upper(value) {
    return /[A-Z]/.test(value)
}
function number(value) {
    return /[1-9]/.test(value)
}
function special(value) {
    return /[!@#$%^&*_-]/.test(value)
}
let password = input.addEventListener('input', (e) => {
    target = e.target.value
    console.log(target);
    
    const requirements = [
        {validation :(target) => target.length >= 8,        dom :document.getElementById('r1')},
        {validation :(target) => upper(target) == true,     dom :document.getElementById('r2')},
        {validation :(target) => number(target) == true,    dom :document.getElementById('r3')},
        {validation :(target) => special(target) == true,   dom :document.getElementById('r4')}
    ]

    requirements.forEach(valid => {
        valid.dom.style.backgroundColor = valid.validation(target) ? 'green' : 'red'
                                            //   condition          ifTrue    ifFlase
    });
})
let prevent = input.addEventListener('keydown', (e) => {
    if (e.keyCode === 32) {
        e.preventDefault()
    }
})
    // if (target.length >= 8) {
    //     document.getElementById('r1').style.backgroundColor = 'green'
    // }else{
    //     document.getElementById('r1').style.backgroundColor = 'red'
    // }if (upper(target) == true) {
    //     document.getElementById('r2').style.backgroun    dColor = 'green'
    // }else{
    //     document.getElementById('r2').style.backgroundColor = 'red'
    // }if (number(target) == true) {
    //     document.getElementById('r3').style.backgroundColor = 'green'
    // }else{
    //     document.getElementById('r3').style.backgroundColor = 'red'
    // }if (special(target) == true) {
    //     document.getElementById('r4').style.backgroundColor = 'green'
    // }else{
    //     document.getElementById('r4').style.backgroundColor = 'red'
    // }
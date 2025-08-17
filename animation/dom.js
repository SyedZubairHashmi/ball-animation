 function thremchanger(){
    console.log(`ha bhia chal raha hai `)
    if (document.body.style.backgroundColor=="black"){
        document.body.style.backgroundColor="white"
        document.body.style.color="black"
    }else{
        document.body.style.backgroundColor="black"
        document.body.style.color="white"
    }
    

}
const myText = document.getElementById('mytext')

document.querySelectorAll('li').forEach((item)=>{  //here data come in node list on it for each can apply
    item.style.textAlign='center'
    item.style.fontSize='40px'
    item.style.listStyle='number'
    item.style.border='2px solid black'
    item.style.borderRadius='25px'
    item.style.marginTop='10px'
    item.style.backgroundColor='red'
    item.style.color='yellow'
    

})
const user =[
    {
        imgUrl:"https://www.google.com/url?sa=i&url=https%3A%2F%2Fen.wikipedia.org%2Fwiki%2FBabar_Azam&psig=AOvVaw02n8CDlSuTZ-Vm7SGWg76a&ust=1717336707943000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCOj3kPjHuoYDFQAAAAAdAAAAABAE"
    }
]
var counter = 0;
const previous=()=>{
    counter--
    user[counter]
}
const next=()=>{
    counter++
    user[counter]

// }
const paragraph = document.querySelector('p')
const text = paragraph.innerText
console.log(text)


paragraph.innerText = `${paragraph.innerHTML.slice(0,4)}`

const show = document.getElementsByTagName('button')[0]
// console.log(show)
function showHandler(){
   paragraph.innerText = text
   
}
show.setAttribute('onclick', 'showHandler()')

var umair = document.getElementById("umair")
umair.className = 'blue'
umair.className += ' red'
var zubair = document.getElementById("zubair")
zubair.className = 'yellow'
umair

function colorChanger(){
   
}

var ball1 = document.createElement('div')
var ball2 = document.createElement('div')
var ball3 = document.createElement('div')
var ball4 = document.createElement('div')
var ball5 = document.createElement('div')

ball1.setAttribute('class','ball')
ball2.setAttribute('class','ball')
ball3.setAttribute('class','ball')
ball4.setAttribute('class','ball')
ball5.setAttribute('class','ball')
var age = 21;
var date = new Date()
var dateofbirth = date.getFullYear() - 
console.log(dateofbirth)

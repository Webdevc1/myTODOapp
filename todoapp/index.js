gsap.from('.special',{duration:3,y:'-50%', rotate:360,ease: 'bounce'})
gsap.from('.middle',{duration:2,y:'-50%', ease: 'bounce'})
// gsap.from('.special',{duration:1,y:'-50%', ease: 'bounce'})

const btf=document.querySelector(".mainForm")
const btn=document.querySelector('#first');
const btd=document.querySelector('#second');
const btt=document.querySelector('#third');
const newDivc=document.querySelector("table")

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function createTodoElement(inf) {
    const newDiv=document.createElement('tr');

    newDiv.id=`divR${inf.name}+${inf.date}+${inf.time}`

    const newDivPara=document.createElement('td')

    newDivPara.textContent=inf.name

    const newDivDate=document.createElement('td')

    newDivDate.textContent=inf.date

    const newDivTime=document.createElement('td')

    newDivTime.textContent=inf.time

    const newDivContainer=document.createElement('td')

    const newDivBtn=document.createElement('button')

    newDivBtn.innerText="Delete"

    newDivBtn.type="submit"

    newDivBtn.addEventListener('click', (e)=>{
        e.preventDefault()
        console.log(`The TODO has been deleted. It's id was ${newDiv.id}`)
        newDiv.remove()
        todos = todos.filter(t => `divR${t.name}+${t.date}+${t.time}` !== newDiv.id);
        localStorage.setItem('todos', JSON.stringify(todos));
    })

    newDivBtn.onclick= ()=>{
        
        gsap.from('#mainbtn',{duration:1, rotate:360})

    }

    newDivContainer.appendChild(newDivBtn)
    newDiv.appendChild(newDivPara);
    newDiv.appendChild(newDivDate);
    newDiv.appendChild(newDivTime);
    newDiv.appendChild(newDivContainer);
    newDivc.appendChild(newDiv);
}

todos.forEach(createTodoElement);

btf.addEventListener('submit',(e)=>{

    e.preventDefault();

    const inf={
        "name":btn.value,
        "date":btd.value,
        "time":btt.value
    };

    todos.push(inf);
    localStorage.setItem('todos', JSON.stringify(todos));
    createTodoElement(inf);
})

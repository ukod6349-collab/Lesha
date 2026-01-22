document.getElementById('form').addEventListener('submit', function(event){
    alert('bbebbebeebbebebebe')
    event.preventDefault();

    //сохраняем информацию из окошка лог
    login = document.getElementById('log').value

    //сохраняем инф. из окошка пароль
    password = document.getElementById('pass').value

    //сохраняем галочку(true/false)
    checkbox = document.getElementById('checkbox').checked

    //проверяем, что окошки НЕ ПУСТЫЕ
    if (!login || !password){
        alert("Incorrect username or password")
        return
    }

    if (!checkbox){
        alert('The entrance is not available, click on the check mark')
        return
    }

    if(login=='The' && password=='Puppeteer' && checkbox){
        alert('Access is open')
        window.location.href = 'Impact.html'
    }else{
        alert("Incorrect username or password")
    }
})

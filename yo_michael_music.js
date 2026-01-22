function playSound(idAudio){

    alert('Sound')
    //сохраняем аудио
    sound = document.getElementById(idAudio);

    sound.currentTime = 0;
    sound.play().catch(e => {
    console.log('Ошибка', e)
    })

}
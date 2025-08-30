window.addEventListener('DOMContentLoaded', function() 
{
    const Ufo = document.getElementsByClassName('UFO')[0];
    const buttons = document.getElementsByClassName('btn');
    const leftButton = buttons[0];
    const upButton = buttons[1];
    const rightButton = buttons[2];
    const downButton = buttons[3];
    
    
    let positionX = 500;
    let positionY = 500;
    
    leftButton.addEventListener('click', function()
    {
        positionX -=25; 
        Ufo.style.left = `${positionX}px`;
        
    });
    upButton.addEventListener('click', function()
    {
        positionY -=25; 
        Ufo.style.top = `${positionY}px`;
        
    });
    rightButton.addEventListener('click', function()
    {
        positionX +=25; 
        Ufo.style.left = `${positionX}px`;
        
    });
    downButton.addEventListener('click', function()
    {
        positionY +=25; 
        Ufo.style.top = `${positionY}px`;
        
    });
});


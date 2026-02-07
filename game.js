kaboom({
    width: 1000,
    height: 500,
    canvas: document.querySelector("#mycanvas")
})

loadSound("hit","sounds/hit.mp3")
loadSound("score","sounds/score.mp3")
loadSound("wooosh","sounds/wooosh.mp3")

loadSprite("flappy","sprites/flappy.png")
loadSprite("background","sprites/background.png")
loadSprite("pipe","sprites/pipe.png")

scene("igra", ()=>{
    add([
        sprite("background",{ 
            width: width(),
            height: height()
        })
    ])

    score = 0
    scoreText = add([
        text("Score: " + score, {size:50}),
        pos(50,20),
        color(255,150,50) /* 0 - 255, tri broja*/ 
    ])

    //   gravity(2000)
    
    flappy = add([
        sprite("flappy"),
        scale(1.8),
        pos(100,100),
        area(),
        body()
    ])

    onMousePress("left", ()=>{
        play("wooosh")
        flappy.jump(400)
    })
    onKeyPress("space", () =>{
        play("wooosh")
        flappy.jump(400)
    })

    flappy.onUpdate( () => {
        if(flappy.pos.y < 0 || flappy.pos.y > height() ){
            play("hit")
            go("end",score)
        }
    })
    
    function napraviCevi(){
        razmak = 150
        nasumicno = rand(-50,50)
        add([
            sprite("pipe"),
            pos(width(), height()/2  + razmak/2 + nasumicno ),
            area(),
            origin("topleft"),
            "cev",
            {passed: false}
        ])
        add([
            sprite("pipe",{flipY: true}),
            pos(width(), height()/2  - razmak/2 + nasumicno ),
            area(),
            origin("botleft"),
            "cev"
        ])
    }

    flappy.collides("cev",()=>{
        play("hit")
        go("end",score)
    })




    loop(1.5,napraviCevi)

    onUpdate("cev", (cev)=>{
        cev.move(-200,0)
        if( cev.pos.x < flappy.pos.x && cev.passed == false){
            score = score + 1
            scoreText.text = "Score: " + score
            cev.passed = true
            play("score")
        }
        
    })

})

highScore = 0

scene("end",(score)=>{
    if(highScore < score){
        highScore = score
    }
    add([
        rect(width(),height()),
        color(10,200,255)
    ])
    add([
        text("Best: "+ highScore + "\n\n"
            + "Current: " + score
        ),
        color(255,0,0),
        pos(width()/4, height()/4)
    ])

    dugme = add([
        rect(100,50),
        pos(width()/2-50,height(-100))
    ])

    onMousePress(("left"), ()=>{
        go("igra")
    })

})

go("igra")

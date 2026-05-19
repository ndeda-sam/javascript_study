// 84 - 70 =14/5 = 2.8 -> 3

let speed = number(prompt("Enter driver speed"))
let speed_limit = 70

if(speed <= speed_limit){
    console.log("Ok")
}else {
    let exceeded_speed = speed -  speed_limit

    let points = Math.floor(exceeded_speed /5)
    points++
    if(points > 12 ){
        console.log("points",points)
        console.log("license suspended")
    }else{
       console.log("speed limit exceeded") 
    }
}
let speed = number(prompt("Enter car speed"))
  let speedlimit = 70
  
  if(points <= speed_limit){
    console.log("ok")
  }else{
    let exceeded_speed = speed - speed_limit
    let points = math.cell(exceeded_speed/5) + 1
    if(points > 12){
        console.log("suspended")
    }else{
        console.log("Demerit points",points)
    }
  }

  let name ="Kate"

  console.log("Myname is",name)
  console.log(`My name is ${name}`)
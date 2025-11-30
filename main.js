
// function one(Callback , allvalue){
//     setTimeout(()=>{

//         let totalItem = 0
//         allvalue.forEach((item)=> {
//             totalItem+= item
//         })
//         console.log('One' , totalItem);
        
//         Callback(totalItem)
        
       
//     }, 1000)
// }


// function two(Callback , p1, p2,p3, p4){
//     setTimeout(()=> {
//         console.log("two");
//         Callback(p1+ p2 + p3 + p4)
//     }, 200)
    
// }

// function three(Callback , value) {

    
    
//      setTimeout(()=>{
//      console.log("three");
//         Callback(value + 10)
//      }, 300)
//   }



// function four(Callback , value){
//     setTimeout(()=> {
//         console.log('four')
//         Callback(value + 10)
//     } , 400)
// }



// function five(Callback , value){
//     setTimeout(()=> {
//         console.log('five')
//         Callback(value + 10)
//     } , 500)
// }



// function six(Callback , value){
//     setTimeout(()=> {
//         console.log('six')
//         Callback(value + 10)
//     } , 600)
// }



// function seven(Callback , value){
//     setTimeout(()=> {
//         console.log('seven')
//         Callback(value + 10)
//     } , 700)
// }



// function Eight(Callback , value){
//     setTimeout(()=> {
//         console.log('Eight')
//         Callback(value + 10)
//     } , 800)
// }



// function Nine(Callback , value){
//     setTimeout(()=> {
//         console.log('Nine')
//         Callback(value + 10)
//     } , 900)
// }



// function Ten(Callback){
//     setTimeout(()=> {
//         console.log('Ten')
//         Callback
//     } , 1000)
// }



// Ten((returnresult)=> {
//     Nine((returnresult2)=> {
//         Eight((returnresult3)=> {
//          seven((returnresult4)=>{
//             six((returnresult5)=> {
//                 five((value)=> {
//                     four((allresul)=> {

//                         three((value)=> {} , allresul)

//                         two((totalvalue)=> {
//                             one((finalResult)=> {
//                                 console.log(finalResult);
                                

//                             })
//                         } ,value , allresul , value , returnresult5)


//                     } , value , returnresult5 , returnresult4 , returnresult3)
                     
//                     three(()=> {} , allresul)
//                 } , returnresult5)
//             } , returnresult4)
//          } , returnresult3)
//         } , returnresult2)
        
//     } , returnresult)
// } , 10)



function one(Callback , allvalue){
    setTimeout(()=>{

        let totalItem = 0
        allvalue.forEach((item)=> {
            totalItem+= item
        })
        console.log('One' , totalItem);
        
        Callback(totalItem)
        
    }, 1000)
}


function two(Callback , p1, p2,p3, p4){
    setTimeout(()=> {
        console.log("two");
        Callback(p1+ p2 + p3 + p4)
    }, 200)
    
}

function three(Callback , value) {
     setTimeout(()=>{
         console.log("three");
         Callback(value + 10)
     }, 300)
}



function four(Callback , value){
    setTimeout(()=> {
        console.log('four')
        Callback(value + 10)
    } , 400)
}

function five(Callback , value){
    setTimeout(()=> {
        console.log('five')
        Callback(value + 10)
    } , 500)
}

function six(Callback , value){
    setTimeout(()=> {
        console.log('six')
        Callback(value + 10)
    } , 600)
}

function seven(Callback , value){
    setTimeout(()=> {
        console.log('seven')
        Callback(value + 10)
    } , 700)
}

function Eight(Callback , value){
    setTimeout(()=> {
        console.log('Eight')
        Callback(value + 10)
    } , 800)
}

function Nine(Callback , value){
    setTimeout(()=> {
        console.log('Nine')
        Callback(value + 10)
    } , 900)
}

function Ten(Callback , value){
    setTimeout(()=> {
        console.log('Ten')
        Callback(value + 10)
    } , 1000)
}



// ---------------------------
// SAME STYLE CALLBACK HELL
// ---------------------------

Ten((returnresult)=> {

    Nine((returnresult2)=> {

        Eight((returnresult3)=> {

            seven((returnresult4)=> {

                six((returnresult5)=> {

                    five((value)=> {

                        four((allresul)=> {

                            three((threeRes)=> {

                                two((totalvalue)=> {

                                    one((finalResult)=> {

                                        console.log("FINAL:", finalResult);

                                    } , [value , allresul , threeRes , totalvalue])

                                } , value , allresul , threeRes , returnresult5)

                            } , allresul)

                        } , value)

                    } , returnresult5)

                } , returnresult4)

            } , returnresult3)

        } , returnresult2)

    } , returnresult)

} , 10)

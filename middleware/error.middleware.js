

export const ErrorMiddleware=  (err,req,res,next)=>{
    let error;
    try {
        error = JSON.parse(err);
        if(error ===""){

        }


    }catch(err){
       console.error(err.message)
    }

}
class ApiError extends Error{
    constructor(
        statusCode,
        message="Something Went Wron",
        errors=[],
        statck=""
    ){
        super(message)
        this.statusCode=statusCode
        this.data=null
        this.message=message
        this.success=false;
        this.errors=errors;
        if(statck){
            this.statck=this.statck;
        }
        else{
            Error.captureStackTrace(this,this.constructor)
        }
    }
}

export {ApiError}

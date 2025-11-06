
function CurlyBraces(){

    const name = "Vaishnavi Biranje"

    function add(a,b){
        return a+b
    }

    function opration(a,b,op){
        if(op=="+"){
            return a+b
        }
        else if(op=="-"){
            return a-b
        }
        else if(op=="*"){
            return a*b
        }
        else if(op=="/"){
            return a/b
        }
        else{
            return "enter valid opration"
        }

    }

    //object
    const userObj={
        name:"vaishnavi biranje",
        email:"vsbiranje@gmail.com",
        age:21
    }

    //Array
    const userArray = ["vidhu", "nidhu","vishu","namita"]


    return(
        <div>
            <h1>JSX With Curly Braces... </h1>
            <h4>variable : my name is {name}</h4>
            <h4>Object : email {userObj.email}</h4>
            <h4>Object : age {userObj.age}</h4>
            <h4>Array : Frinds {userArray[0]} , {userArray[1]} , {userArray[2]}</h4>
            <h4>Function : add {add(6,8)}</h4>
            <h4>Arthmetic opration : {opration(34,56,"*")}</h4>
            <input type="text" value={name} />
        </div>
    )
}
export default CurlyBraces
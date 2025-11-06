function userForm(req,resp){
     resp.write(
        `<form action="/submit" method="post">
             <input type="text" placeholder="enter name"/>
             <input type="text" placeholder="enter email"/>
             <button>Submit</button>   
            </form>`
     )
}

module.exports = userForm;
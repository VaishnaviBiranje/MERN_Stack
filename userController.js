import { userList } from "../model/userModel.js";

export function handluser(req,resp){
    const userData = userList()
  resp.render('user',{users:userData});  
}
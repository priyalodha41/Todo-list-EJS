const express=require('express');
const app=express();
const port=3000;

app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
app.get('/',(req,res)=>{
    res.render('index',{arr,deletedTask,editTasked});
})
let arr=[];
let deletedTask=[];
let editTasked=null;

app.post('/add',(req,res)=>{
    console.log(req.body);
    let obj={
        id:Date.now(),
        title:req.body.title,
        description:req.body.description,
        isDelete:false
    }
    arr.push(obj);
    console.log(arr);
    res.redirect('/');
})

app.get('/delete/:id',(req,res)=>{
    let id=req.params.id;
    arr=arr.map((task)=>{
        if(task.id==id){
            task.isDelete=true;
            deletedTask.push(task);
        }        
        return task;
    })
    res.redirect('/');
})

app.get('/edit/:id',(req,res)=>{
    let id=req.params.id;
   let editTask=arr.find((task)=>{
    return task.id==id;
   })
   editTasked=editTask;
   res.redirect('/');
})

app.post('/update/:id',(req,res)=>{
    let data={
        id:req.params.id,
        title:req.body.title,
        description:req.body.description,
    }
    arr=arr.map((task)=>{
        if(task.id==data.id){
            return data;
        }
        return task;
    })
    editTasked=null;
    res.redirect('/');
})
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})
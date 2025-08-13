const mongodb = require ('mongodb')

const mongoClient = mongodb.MongoClient

const connectionUrl = 'mongodb://127.0.0.1:27017'
const dbname = 'Task-4' 
mongoClient.connect (connectionUrl , (error , res1)=>{
    if (error) {
        return console.log('error has occured')
    }
    console.log('all perf')
    const db = res1.db(dbname)


    db.collection('users').insertOne({
        
        name : 'islam',
        age : 26
        ,

    },(error,data) =>{
        if(error){
            console.log('Unable to insert data')
        }
        console.log(data.insertedId)
    })

        db.collection('users').insertOne({
        
          name : 'Fatimah',
        age : 24 ,

    },(error,data) =>{
        if(error){
            console.log('Unable to insert data')
        }
        console.log(data.insertedId)
    })
    
    

    db.collection ('users').insertMany([
        {
            name : 'Mohammed',
            age : 27
        },
        {
            name : 'Ali',
            age : 27
        },
        {
            name : 'Huda',
            age : 27
        },
        {
            name : 'Reem',
            age : 27
        },
        {
            name : 'Layan',
            age : 27
        }, 
        {
            name : 'Mahdi',
            age : 21
        },
        {
            name : 'Abass',
            age : 31
        },
        {
            name : 'Bushra',
            age : 31
        },
        {
            name : 'Noor',
            age : 31
        } ,
         {
            name : 'Sara',
            age : 39
        }

    ] , (error,data)=>{
        if(error){
            console.log("Unable to insert data")
        }
        // console.log(data.insertedCount)
    })


    db.collection('users').find({age:27}).limit(3).toArray((error,users)=>{
                if(error){
                    return console.log('Error has occurred')
                }
                console.log(users)
            })

      db.collection("users").updateOne({_id:mongodb.ObjectId("689c6980b04d1e347beb2180")},{
        $set:{name: "Faisal" },
         $inc: {age: 1}
     }).
     then((data1)=>{console.log(data1.modifiedCount)})
     .catch((error)=> {console.log(error)})

         db.collection("users").updateOne({_id:mongodb.ObjectId("689c6980b04d1e347beb2181")},{
        $set:{name: "Alma" },
          $inc: {age: 1}
     }).
     then((data1)=>{console.log(data1.modifiedCount)})
     .catch((error)=> {console.log(error)})

     db.collection("users").updateOne({_id:mongodb.ObjectId("689c6980b04d1e347beb2182")},{
        $set:{name: "Radwan" },
          $inc: {age: 1}
     }).
     then((data1)=>{console.log(data1.modifiedCount)})
     .catch((error)=> {console.log(error)})

         db.collection("users").updateOne({_id:mongodb.ObjectId("689c6980b04d1e347beb2183")},{
        $set:{name: "Rawan" },
          $inc: {age: 1}
     }).
     then((data1)=>{console.log(data1.modifiedCount)})
     .catch((error)=> {console.log(error)})

     db.collection('users').updateMany({},{
        $inc: {age: 10}
    }).
    then((data1)=>{console.log(data1.modifiedCount)})
    .catch((error)=> {console.log(error)})

    db.collection('users').deleteMany({age:41})
    .then((data1)=>{console.log(data1.deletedCount)})
   .catch((error)=> {console.log(error)})

})
 

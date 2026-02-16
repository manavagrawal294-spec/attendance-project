const connection= require("../include/dbconnection");
class SubjectsService{
    getAllSubjects(){
        const p=new Promise((resolve,reject)=>{
            const query="SELECT subjects.*,classes.* FROM subjects JOIN classes ON subjects.cid=classes.cid";
            connection.query(query, (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
        return p;
    }
    getSubjectsByClassId(classId){
        const p=new Promise((resolve,reject)=>{
            const query="SELECT * FROM subjects WHERE cid = ?";
            connection.query(query,[classId], (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
        return p;
    }
    addSubjects(subjectData){
        console.log(subjectData);
        const p=new Promise((resolve,reject)=>{
            connection.query('INSERT INTO subjects (title, cid) VALUES (?, ?)', [subjectData.title, subjectData.cid], (err, result) => {
                if(err){
                    reject(err);
                    console.log(err);
                }else{
                    resolve(result);
                    console.log(result);
                }
            });
        });
        return p;
    }
    deleteSubject(subjectId){
        const p=new Promise((resolve,reject)=>{
            const query="DELETE FROM subjects WHERE cid = ?";
            connection.query(query,[subjectId],(err,result)=>{
                if(err){
                    reject(err);
                }else{
                    resolve(result);
                }
            });
        });
        return p;
    }
   
}


module.exports=new SubjectsService();
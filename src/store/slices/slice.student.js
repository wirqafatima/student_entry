import { createSlice,createAsyncThunk } from '@reduxjs/toolkit';
import { db } from "../../config/firebase"; 
import { ref, push } from 'firebase/database'; // Realtime DB methods
import { collection,addDoc,getDocs,updateDoc,deleteDoc,doc } from 'firebase/firestore';

const addStudents=createAsyncThunk("student/addStudents",async(studentData)=>{
try{
 const docRef = await addDoc(collection(db,"student"),studentData);
 return{id:docRef.id,...studentData};
}catch(e){
  console.log("Error adding document:",e);
}
});


const getStudents=createAsyncThunk("student/getStudents",async()=>{
  const querySnap= await getDocs(collection(db,"student"));
  return querySnap.docs.map((student)=>({
id:student.id,...student.data()
  }));
});

 const updateStudents=createAsyncThunk("student/updateStudents",async(studentData)=>{
try{
  await updateDoc(doc(db,"student" ,studentData.id),studentData);
  return studentData;
}catch(e){
console.log("Error updating document:",e);
throw e;
}
});



const deleteStudents=createAsyncThunk("student/deleteStudents",async(studentData)=>{
  try{
    await deleteDoc(doc(db,"student",studentData.id));
    return studentData.id;
  }catch(e){
console.log("Error deleting element:",e);
throw e;
  }
});





const studentSlice=createSlice({
    name:'student',
    initialState:{
students:[],
isLoading:false,
error:""
    },

reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addStudents.pending, (state) => {
      state.isLoading = true;
        state.error = null;
      })
      .addCase(addStudents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.students =[action.payload, ...state.students]; // Syncs local state with Firebase
      })
      .addCase(addStudents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      }).addCase(getStudents.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getStudents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.students =action.payload; 
      })
      .addCase(getStudents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      }).addCase(updateStudents.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateStudents.fulfilled, (state, action) => {
        state.isLoading = false;
     const index=   state.students.findIndex(s=>s.id===action.payload.id);
     if(index!==-1) {state.students[index]=action.payload};
      })
      .addCase(updateStudents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      }).addCase(deleteStudents.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteStudents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.students =state.students.filter(s=>s.id !==action.payload);
      })
      .addCase(deleteStudents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });

    }
});
 export  {addStudents,getStudents,updateStudents,deleteStudents}
export default studentSlice.reducer;




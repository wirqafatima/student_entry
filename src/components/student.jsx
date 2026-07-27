import React,{useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Modal from 'react-modal'
import { addStudents,getStudents,deleteStudents} from '../store/slices/slice.student'
import Model from './model/Model'
import { timestampAdd } from 'firebase/firestore/pipelines'
import axios from "axios"

const Student=()=> {

const[name,setName]=useState('');
const[roll,setRoll]=useState('');
const[grade,setGrade]=useState('');
const[age,setAge]=useState('');
const[address,setAddress]=useState('');
const[image,setImage]=useState(null);
const[modalIsOpen,setIsOpen]=useState(false);
const[student,setStudent]=useState(null);

// Tracks upload process state
const[isUploading, setIsUploading]=useState(false);

const students=useSelector((store)=> store.studentSlice.students);
const loading=useSelector((store)=>store.studentSlice.isLoading);
const dispatch=useDispatch();

function openModal(student){
  setStudent(student);
  setIsOpen(true);
}

const handleSubmit=()=>{
   let data ={
    name,
    roll,
    grade,
    age,
    address,
    image, // This will now correctly pass the URL string to your Firebase thunk
    date:new Date().toLocaleDateString(),
   } 
   console.log("Submitting Student Data: ", data)
   dispatch(addStudents(data))
   
   // Clear form fields
   setName(''); setRoll(''); setGrade(''); setAge(''); setAddress(''); setImage(null);
}

useEffect(()=>{
dispatch(getStudents())
},[dispatch])

const onImageHandler=async(e)=>{
  // FIXED: Changed from e.target.files to e.target.files[0]
  let file=e.target.files[0]; 
  
  if(file){
    try{
      setIsUploading(true); 
      const data= new FormData()
      data.append("file" ,file)
      data.append("upload_preset","ml_default")
      
      let res = await axios.post(
        "https://api.cloudinary.com/v1_1/uvdkkdop/image/upload",
        data
      );
      
      let secureUrl=res.data.secure_url;
      setImage(secureUrl);
      console.log("Cloudinary URL received and saved in state: ", secureUrl)
    }catch(err){
      // Enhanced logging to see exact API response issues
      console.error("Cloudinary Error:", err.response ? err.response.data : err.message);
    }finally{
      setIsUploading(false); 
    }
  }
};


  return (
    <>
<div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 mt-30">
  <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg border border-gray-100">
    <h2 className="mb-6 text-center text-2xl font-bold text-indigo-400">Student Data Entry Form</h2>
    
    <div className="space-y-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor='name' className="text-sm font-semibold text-gray-700">Name:</label>
        <input 
          className='w-full rounded-lg border-2 border-indigo-400 px-3 py-2 outline-none transition focus:border-red-700 focus:ring-2 focus:ring-red-100' 
          type='text' 
          id='name' 
          placeholder='Enter your name' 
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor='roll' className="text-sm font-semibold text-gray-700">Roll no:</label>
        <input 
          className='w-full rounded-lg border-2 border-indigo-400 px-3 py-2 outline-none transition focus:border-red-700 focus:ring-2 focus:ring-red-100' 
          type='number' 
          id='roll' 
          placeholder='Enter your roll no' 
          value={roll}
          onChange={(e)=>setRoll(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor='grade' className="text-sm font-semibold text-gray-700">Grade:</label>
        <input 
          className='w-full rounded-lg border-2 border-indigo-400 px-3 py-2 outline-none transition focus:border-red-700 focus:ring-2 focus:ring-red-100' 
          type='text' 
          id='grade' 
          placeholder='Enter your grade' 
          value={grade}
          onChange={(e)=>setGrade(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor='age' className="text-sm font-semibold text-gray-700">Age:</label>
        <input 
          className='w-full rounded-lg border-2 border-indigo-400 px-3 py-2 outline-none transition focus:border-red-700 focus:ring-2 focus:ring-red-100' 
          type='number' 
          id='age' 
          placeholder='Enter your age' 
          value={age}
          onChange={(e)=>setAge(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor='address' className="text-sm font-semibold text-gray-700">Address:</label>
        <input 
          className='w-full rounded-lg border-2 border-indigo-400 px-3 py-2 outline-none transition focus:border-red-700 focus:ring-2 focus:ring-red-100' 
          type='text' 
          id='address' 
          placeholder='Enter your address' 
          value={address}
          onChange={(e)=>setAddress(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor='image' className="text-sm font-semibold text-gray-700">Image:</label>
        <input 
          className='w-full rounded-lg border-2 border-indigo-400 px-3 py-2 outline-none transition focus:border-red-700 focus:ring-2 focus:ring-red-100' 
          type='file' 
          onChange={(e)=>onImageHandler(e)}
        />
      </div>

      <button 
        className={`mt-2 w-full rounded-lg p-3 font-semibold text-white transition active:scale-[0.98] ${
          isUploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500'
        }`} 
        onClick={handleSubmit}
        disabled={isUploading}
      >
        {isUploading ? 'Uploading Image...' : 'Submit'}
      </button>
    </div>
  </div>
</div>


<div>
   {    loading?(
    <div className='flex justify-center items-center py-6 '>
      <span className='visually-hidden font-bold'>Loading...</span>
      </div>): (
    
    students && students.map((student)=>(
      <div key={student.id} className=' border-2 border-indigo-400 mt-9  bg-gray-50 w-60 rounded-2xl pl-3 h-auto py-4'>
        <h1 className='text-sm font-semibold text-gray-700'> <span className='text-black font-semibold text-lg'>Name:</span>  {student.name}</h1>
        <h1 className='text-sm font-semibold text-gray-700'> <span className='text-black font-semibold text-lg '>Age:</span> {student.age}</h1>
        <h1 className='text-sm font-semibold text-gray-700'> <span className='text-black font-semibold text-lg '>Grade:</span> {student.grade}</h1>
        <h1 className='text-sm font-semibold text-gray-700'> <span className='text-black font-semibold text-lg '>Address:</span> {student.address}</h1>
        <h1 className='text-sm font-semibold text-gray-700'> <span className='text-black font-semibold text-lg '>Roll:</span>{student.roll}</h1>
        
        {/* Render safe fallback if Firestore entry lacks a valid image path */}
        {student.image ? (
          <img src={student.image} alt="Student Profile" className="w-11/12 h-32 object-cover mt-2 rounded-lg" />
        ) : (
          <div className="w-11/12 h-32 bg-gray-200 mt-2 flex items-center justify-center rounded-lg text-gray-400 text-xs">No Image</div>
        )}

        <button className='rounded-md bg-indigo-600 p-3 font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98] w-20 h-10 mt-5' onClick={()=>dispatch(deleteStudents(student))}>Delete</button>
        <button className='rounded-md bg-indigo-600 p-3 font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98] w-20 h-10 mt-5 ml-7' onClick={()=>openModal(student)} >Update</button>
      </div>
    ))   
   )}
</div>

<Model modalIsOpen={modalIsOpen} setIsOpen={setIsOpen} student={student}/>
    </>
  )
}

export default Student
